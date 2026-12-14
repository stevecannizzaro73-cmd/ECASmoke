const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

const source = join(__dirname, '../src');
const app = readFileSync(join(source, 'app.js'), 'utf8');
const plans = readFileSync(join(source, 'residential-plans.js'), 'utf8');
const mount = app.lastIndexOf('\n  var Is = Pt(He(), 1);');
assert.ok(mount > 0);
const { presets, sectionLayout } = runInNewContext(
  plans + '\n' + app.slice(0, mount) +
  '\nreturn { presets: Yi, sectionLayout: buildingSectionLayout }; })();',
);

test('sections keep the apartments and separate buildings on their respective sides', () => {
  for (const preset of presets) {
    for (const situation of Object.keys(preset.situations)) {
      const { building } = preset.create(situation);
      const { levels, columnCount } = sectionLayout(building);
      if (preset.id.startsWith('housing-')) {
        assert.equal(columnCount, 3);
        for (const { columns, level } of levels) {
          const columnIds = columns.map(column => column.volumes.map(volume => volume.anchor.id));
          assert.ok(columnIds[0].includes(`west-${level}-bath`));
          assert.ok(columnIds[2].includes(`east-${level}-bath`));
          assert.ok(columnIds[0].every(id => id.startsWith('west-')));
          assert.ok(columnIds[2].every(id => id.startsWith('east-')));
          assert.ok(columnIds[1].every(id => id === `stair-${level}` || id === `landing-${level}`));
        }
      } else if (preset.id === 'ferrajo') {
        assert.equal(columnCount, 3);
        for (const { columns, level } of levels) {
          assert.ok(columns[0].volumes.some(volume => volume.anchor.planBuilding === 'A'));
          assert.ok(columns[2].volumes.some(volume => volume.anchor.planBuilding === 'B'));
          assert.ok(columns[1].volumes.some(volume => volume.anchor.role === 'parking') === (level === -1));
          columns.forEach(({ volumes }, index) => {
            assert.ok(volumes.every(({ anchor }) => !anchor.planBuilding || anchor.planBuilding === ['A', '', 'B'][index]));
          });
        }
      }
    }
  }
});

test('all catalogue sections place every room and vertical link once on the correct level', () => {
  let checked = 0;
  for (const preset of presets) {
    for (const situation of Object.keys(preset.situations)) {
      const { building } = preset.create(situation);
      const { levels } = sectionLayout(building);
      const label = `${preset.id}, ${situation}`;
      const allLevels = [...new Set(building.rooms.map(room => room.floor ?? 0))].sort((a, b) => b - a);
      assert.deepEqual(Array.from(levels, level => level.level), allLevels, label);
      const roomLocations = new Map();
      const linkLocations = new Map();
      for (const { level, columns } of levels) {
        columns.forEach(({ volumes, links }, column) => {
          for (const { rooms, name } of volumes) {
            assert.ok(name.trim().length > 0, label);
            for (const room of rooms) {
              assert.ok(!roomLocations.has(room.id), label);
              assert.equal(room.floor ?? 0, level, label);
              roomLocations.set(room.id, { level, column });
            }
          }
          for (const { opening } of links) {
            assert.ok(!linkLocations.has(opening.id), label);
            linkLocations.set(opening.id, { level, column });
          }
        });
        if (preset.number === 7) {
          assert.deepEqual(Array.from(columns, column => column.volumes[0].name), ['Cage A', 'Parking', 'Cage B']);
        }
      }
      assert.equal(roomLocations.size, building.rooms.length, label);
      const verticalOpenings = building.openings.filter(opening => opening.kind === 'vertical');
      assert.equal(linkLocations.size, verticalOpenings.length, label);
      for (const opening of verticalOpenings) {
        const source = roomLocations.get(opening.a);
        const destination = roomLocations.get(opening.b);
        assert.ok(source.level < destination.level, label);
        assert.equal(source.column, destination.column, label);
        assert.deepEqual(linkLocations.get(opening.id), destination, label);
      }
      checked++;
    }
  }
  assert.equal(checked, 24);
});
