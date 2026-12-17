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
const { presets, Engine, createFan, direction } = runInNewContext(
  plans + '\n' + app.slice(0, mount) +
  '\nreturn { presets: Yi, Engine: ji, createFan: Da, direction: openingFlowDirection }; })();',
);

const flowAt = (reading, id) => reading.flows.find(flow => flow.id === id);
const outward = flow => flow.a === null ? -flow.net : flow.net;

function alignFan(scenario, opening, distance = 1.5) {
  const side = opening.a === null ? -1 : 1;
  const x = side * opening.normal.x;
  const y = side * opening.normal.y;
  const fan = createFan(scenario, {
    x: opening.center.x - x * distance,
    y: opening.center.y - y * distance,
  }, opening.floor ?? 0);
  assert.equal(fan.active,false);
  fan.active = true;
  fan.angle = (360 + Math.atan2(y, x) * 180 / Math.PI) % 360;
  scenario.fans = [fan];
}

function checkAirBalance(reading) {
  assert.equal(reading.converged, true);
  const total = reading.flows.filter(flow => flow.a === null || flow.b === null)
    .reduce((sum, flow) => sum + outward(flow), 0);
  assert.ok(Math.abs(total) < 1e-7, 'outside inflows and outflows balance');
  assert.ok(reading.flowResidualM3S < 1e-7, 'flow balance holds in each room');
}

test('the two parking scenarios draw air through both lightwells while extracting through the garage', () => {
  const parking = presets.filter(preset => /^parking-/.test(preset.id));
  assert.equal(parking.length, 2);
  for (const preset of parking) {
    for (const situation of Object.keys(preset.situations)) {
      const scenario = preset.create(situation);
      const garage = scenario.building.openings.find(opening => opening.id === 'entry--1');
      garage.fraction = 1;
      alignFan(scenario, garage);

      const engine = new Engine(scenario);
      for (const reading of [engine.snapshot(), engine.step(600)]) {
        assert.equal(reading.captures[0].openingId, garage.id);
        assert.ok(outward(flowAt(reading, garage.id)) > 0.005);
        for (const well of scenario.building.openings.filter(opening => opening.kind === 'lightwell')) {
          const flow = flowAt(reading, well.id);
          assert.ok(outward(flow) < -0.005);
          assert.equal(direction(well, flow), '↓');
        }
        checkAirBalance(reading);
      }

      garage.fraction = 0;
      const well = scenario.building.openings.find(opening => opening.id === 'lightwell-west');
      alignFan(scenario, well);
      engine.configure(scenario);
      const reading = engine.snapshot();
      assert.equal(reading.captures[0].openingId, well.id);
      assert.ok(outward(flowAt(reading, well.id)) > 0.005);
      assert.ok(outward(flowAt(reading, 'lightwell-east')) < -0.005);
      assert.equal(direction(well, flowAt(reading, well.id)), '↑');
      assert.equal(flowAt(reading, garage.id).net, 0);
      checkAirBalance(reading);
    }
  }
});

test('extraction admits air through other open doors, windows, and roof vents', () => {
  for (const [presetId, exhaustId, intakeIds] of [
    ['apartment', 'w-bedroom', ['entry', 'w-living']],
    ['housing-true-true', 'entry-0', ['window-a-0', 'roof']],
  ]) {
    const scenario = presets.find(preset => preset.id === presetId).create();
    const openings = new Map(scenario.building.openings.map(opening => [opening.id, opening]));
    for (const opening of openings.values())
      if (['door', 'window', 'roof'].includes(opening.kind)) opening.fraction = 1;
    alignFan(scenario, openings.get(exhaustId));
    // Isolate mechanical extraction from the independent buoyancy contribution.
    scenario.environment.indoorC = scenario.environment.temperatureC;

    const engine = new Engine(scenario);
    const reading = engine.snapshot();
    assert.equal(reading.captures[0].openingId, exhaustId);
    assert.ok(outward(flowAt(reading, exhaustId)) > 0.005);
    for (const id of intakeIds) assert.ok(outward(flowAt(reading, id)) < -0.005);
    if (openings.has('roof')) assert.equal(direction(openings.get('roof'), flowAt(reading, 'roof')), '↓');
    checkAirBalance(reading);

    openings.get(exhaustId).fraction = 0;
    engine.configure(scenario);
    const closed = engine.snapshot();
    assert.equal(closed.captures[0].openingId, null);
    assert.equal(flowAt(closed, exhaustId).net, 0);
    checkAirBalance(closed);
  }
});

test('every starting situation has balanced flows in its initial and extraction configurations', () => {
  let checked = 0;
  for (const preset of presets) {
    for (const situation of Object.keys(preset.situations)) {
      const scenario = preset.create(situation);
      const baseline = new Engine(scenario);
      checkAirBalance(baseline.snapshot());
      checkAirBalance(baseline.step(300));

      const exterior = scenario.building.openings.filter(opening => opening.a === null || opening.b === null);
      for (const opening of scenario.building.openings) opening.fraction = 1;
      scenario.environment.windMPS = 0;
      scenario.environment.indoorC = scenario.environment.temperatureC;
      const exhaust = exterior.find(opening => {
        if (!['door', 'ramp', 'window'].includes(opening.kind) && !(opening.kind === 'lightwell' && opening.wallId))
          return false;
        return [1.5, 0.5].some(distance => {
          alignFan(scenario, opening, distance);
          return new Engine(scenario).snapshot().captures[0].openingId === opening.id;
        });
      });
      assert.ok(exhaust, situation + ' has a capturable exhaust opening');

      const engine = new Engine(scenario);
      const reading = engine.snapshot();
      const others = reading.flows.filter(flow => (flow.a === null || flow.b === null) && flow.id !== exhaust.id);
      if (exterior.length === 1) {
        assert.ok(Math.abs(flowAt(reading, exhaust.id).net) < 1e-7, situation + ' has no makeup air path');
      } else {
        assert.ok(outward(flowAt(reading, exhaust.id)) > 0.005, situation + ' extracts air');
        assert.ok(others.some(flow => outward(flow) < -0.005), situation + ' admits makeup air');
        assert.ok(others.every(flow => outward(flow) <= 1e-7), situation + ' has no passive cold-air outflow');
      }
      checkAirBalance(reading);
      const running = engine.step(300);
      checkAirBalance(running);
      assert.ok(Math.abs(running.massErrorG) < 1e-8, situation + ' smoke mass is conserved');
      assert.ok(Math.abs(running.co.massErrorG) < 1e-8, situation + ' CO mass is conserved');
      assert.ok(Math.abs(running.combustion.oxygenErrorKg) < 1e-8, situation + ' oxygen mass is conserved');
      checked++;
    }
  }
  assert.equal(checked, 22);
});
