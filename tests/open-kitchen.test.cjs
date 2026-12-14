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
const { presets, Engine, roomAt, roomArea, roomVolume, loadScenario } = runInNewContext(
  plans + '\n' + app.slice(0, mount) +
  '\nreturn { presets: Yi, Engine: ji, roomAt: jt, roomArea, roomVolume, loadScenario: loadScenarioForLibrary }; })();',
);

test('the kitchen and living room in apartment B share one volume in every housing exercise', () => {
  let tested = 0;
  for (const preset of presets.filter(preset => preset.id.startsWith('housing-'))) {
    for (const situation of Object.keys(preset.situations)) {
      const scenario = loadScenario(JSON.stringify(preset.create(situation)));
      const { walls, openings } = scenario.building;
      const firePosition = { x: 18, y: 4 };
      for (const floor of [0, 1, 2]) {
        const room = roomAt(scenario, firePosition, floor);
        assert.equal(room.id, `east-${floor}-hall`);
        assert.equal(roomAt(scenario, { x: 18, y: 6 }, floor), room, 'the former divider is inside the room');
        assert.equal(roomAt(scenario, { x: 18, y: 8 }, floor), room);
        assert.ok(Math.abs(roomArea(room) - 31.2) < 1e-7);
        assert.ok(Math.abs(roomVolume(room) - 78) < 1e-7);

        const divider = walls.find(wall => wall.id === `partition-east-${floor}-transverse`);
        assert.ok(Math.abs(divider.start.x - 16.2) < 1e-7, 'the wall along the bedroom remains');
        assert.equal(divider.end.x, 13);
        assert.ok(openings.some(opening => opening.id === `inside-east-${floor}-bed` && opening.wallId === divider.id));
        assert.ok(!openings.some(opening => opening.id === `inside-east-${floor}-kitchen`));
        assert.ok(openings.some(opening => opening.id === `inside-west-${floor}-kitchen`));
        for (const kind of ['kitchen', 'living']) {
          assert.equal(openings.find(opening => opening.id === `window-${kind}-east-${floor}`).a, room.id);
        }
      }

      scenario.fires = [{ id: 'test-fire', roomId: 'east-0-hall', floor: 0, position: firePosition,
        powerKW: 500, smokeGPS: 0.3, fuelMJ: 300, delay: 0, active: true }];
      const reading = new Engine(scenario).step(40);
      const livingRoom = roomAt(scenario, { x: 18, y: 8 }, 0);
      assert.ok(reading.rooms[livingRoom.id].concentration > 0, 'a fire in the kitchen also fills the living room');
      tested++;
    }
  }
  assert.equal(tested, 8);
});
