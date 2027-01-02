// Cellar doors are slatted: closed, they still let air, smoke and heat through (v1.6.1).
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');
const source = join(__dirname, '../src');
const app = readFileSync(join(source, 'app.js'), 'utf8');
const plans = readFileSync(join(source, 'residential-plans.js'), 'utf8');
const { Engine, catalogue, save, load, fire, slatted, coloured } = runInNewContext(plans + '\n' + app.slice(0, app.lastIndexOf('\n  var Is = Pt(He(), 1);')) +
  '\nreturn { Engine: ji, catalogue: Yi, save: X1, load: loadScenarioForLibrary, fire: D1, slatted: isSlattedDoor, coloured: hasOpeningStateColour }; })();', { structuredClone });
const create = (id, situation) => catalogue.find(preset => preset.id === id).create(situation);

function burningCellar(solid, open = 0) {
  const scenario = create('ferrajo', 'empty');
  const room = scenario.building.rooms.find(item => item.id === 'f-1-A-cave04');
  scenario.fires.push(fire(scenario, { x: room.x + room.width / 2, y: room.y + room.depth / 2 }, room.id, -1));
  for (const port of scenario.building.openings) if (slatted(port)) { port.fraction = open; if (solid) delete port.porosity; }
  if (solid) for (const port of scenario.building.openings) if (port.kind === 'partition') port.porosity = 0.1;
  return scenario;
}

test('only the doors between a cellar and its corridor are slatted', () => {
  for (const { id } of catalogue) {
    const { openings, rooms } = create(id).building, role = key => rooms.find(room => room.id === key)?.role;
    for (const port of openings) {
      const roles = [role(port.a), role(port.b)];
      assert.equal(slatted(port), port.kind === 'door' && roles.includes('cellar') && roles.includes('cellar-corridor'), id + ' ' + port.id);
      if (slatted(port)) assert.equal(coloured(port), false, port.id);
    }
    assert.equal(openings.filter(slatted).length, { ferrajo: 14, moliere: 26 }[id] ?? 0, id);
  }
});
test('a closed cellar door lets smoke and heat into the corridor, less than an open one', () => {
  const [solid, closed, open] = [burningCellar(true), burningCellar(false), burningCellar(false, 1)].map(s => new Engine(s).step(120));
  const corridor = s => s.rooms['f-1-A-corridor'];
  assert.ok(corridor(closed).concentration > corridor(solid).concentration * 1.5);
  assert.ok(corridor(closed).temperatureC > corridor(solid).temperatureC);
  assert.ok(corridor(open).concentration > corridor(closed).concentration);
  assert.ok(closed.converged && Math.abs(closed.massErrorG) < 1e-7);
  const flow = closed.flows.find(item => item.id === 'f-1-opening-A-cave-04');
  assert.ok(flow.actualAB > 0 && flow.actualBA > 0, 'air goes both ways between the slats');
  assert.equal(closed.rooms['f-1-A-stair'].massG, 0, 'the closed stair door stays tight');
});
test('a saved exercise keeps its doors, solid before v1.6.1 and slatted since', () => {
  for (const solid of [true, false]) {
    const scenario = burningCellar(solid), reopened = load(save(scenario));
    assert.equal(reopened.building.openings.filter(slatted).length, solid ? 0 : 14);
    assert.ok(reopened.building.openings.filter(port => port.kind === 'partition').every(port => port.porosity === (solid ? 0.1 : 0.4)));
    assert.deepEqual(new Engine(reopened).step(30), new Engine(scenario).step(30));
  }
  const wrong = JSON.parse(save(burningCellar(false)));
  const target = (wrong.scenario ?? wrong).building.openings.find(port => port.porosity && port.kind === 'door');
  target.porosity = 2;
  assert.throws(() => load(JSON.stringify(wrong)));
});
