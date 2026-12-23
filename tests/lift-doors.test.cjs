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
const { presets, Engine, loadScenario, serialize, isLiftDoor } = runInNewContext(
  plans + '\n' + app.slice(0, mount) +
  '\nreturn { presets: Yi, Engine: ji, loadScenario: loadScenarioForLibrary, serialize: X1, isLiftDoor }; })();',
);

test('only doors leading into an elevator shaft use binary opening states', () => {
  for (const preset of presets) {
    for (const situation of Object.keys(preset.situations)) {
      const scenario = preset.create(situation);
      const { rooms, openings } = scenario.building;
      const doors = openings.filter(opening => opening.kind === 'door' && opening.id.includes('lift'));
      assert.equal(doors.length, preset.id === 'ferrajo' ? 8 : preset.id === 'moliere' ? 10 : preset.id === 'levels' ? 12 : 0);
      assert.deepEqual(openings.filter(opening => isLiftDoor(opening, rooms)), doors);
      assert.ok(doors.every(opening => opening.fraction === 0 || opening.fraction === 1));
    }
  }
});

test('partial lift openings become fully open on import and during engine configuration', () => {
  for (const id of ['ferrajo', 'moliere']) {
    const scenario = presets.find(preset => preset.id === id).create('isolated');
    const doors = scenario.building.openings.filter(opening => opening.kind === 'door' && opening.id.includes('lift'));
    const otherDoor = scenario.building.openings.find(opening =>
      opening.id === (id === 'ferrajo' ? 'f-1-opening-parking-ramp' : 'f-2-opening-parking-stair'));
    assert.ok(otherDoor);
    const engine = new Engine(scenario);

    doors.forEach((opening, index) => { opening.fraction = index % 2 ? 0 : 0.37; });
    otherDoor.fraction = 0.37;
    const imported = loadScenario(JSON.stringify(scenario));
    const saved = JSON.parse(serialize(scenario));
    engine.configure(scenario);
    for (const copy of [imported, saved, engine.scenario, new Engine(scenario).scenario]) {
      const openings = new Map(copy.building.openings.map(opening => [opening.id, opening]));
      doors.forEach((door, index) => assert.equal(openings.get(door.id).fraction, index % 2 ? 0 : 1));
      assert.equal(openings.get(otherDoor.id).fraction, 0.37);
    }
    assert.ok(doors.some(opening => opening.fraction === 0.37));
  }
});
