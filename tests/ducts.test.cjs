const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

const source = join(__dirname, '../src');
const app = readFileSync(join(source, 'app.js'), 'utf8');
const plans = readFileSync(join(source, 'residential-plans.js'), 'utf8');
const mount = app.lastIndexOf('\n  var Is = Pt(He(), 1);');
const { presets, Engine, fanAt, solve, floorOf, ductRoute, ductOutletPoint, ductPlume, outgoingSmoke,
  save, load, isPermanentlyOpen } = runInNewContext(plans + '\n' + app.slice(0, mount) +
    '\nreturn {presets:Yi,Engine:ji,fanAt:Da,solve:$s,floorOf:R,ductRoute,ductOutletPoint,ductPlume,' +
    'outgoingSmoke,save:X1,load:loadScenarioForLibrary,isPermanentlyOpen};})();');

const sleeve = (x,y,floor=0) => ({outlet:{x,y},floor,length:10});
const flow = (state,id) => state.flows.find(item=>item.id===id);
function apartment() {
  const scenario=presets[0].create();
  const entry=scenario.building.openings.find(port=>port.id==='entry');
  const fan=fanAt(scenario,{x:11,y:8},0);
  fan.duct=sleeve(11,11);
  scenario.fans=[fan];
  entry.fraction=1;
  return {scenario,entry,fan};
}

test('a sleeve can exit through each exterior door or ramp, only when open',()=>{
  for (const preset of presets) {
    const scene=preset.create();
    const doors=scene.building.openings.filter(port=>['door','ramp'].includes(port.kind) && (!port.a || !port.b));
    assert.ok(doors.length,preset.id);
    for (const door of doors) {
      const sign=door.a ? 1 : -1;
      const start={x:door.center.x-.55*sign*door.normal.x,y:door.center.y-.55*sign*door.normal.y};
      const floor=floorOf(door);
      const fan=fanAt(scene,start,floor);
      scene.fans=[fan];
      const tip=ductOutletPoint(scene,start,door.center,floor);
      fan.duct=sleeve(tip.x,tip.y,floor);
      if (!isPermanentlyOpen(door)) {
        door.fraction=0;
        assert.match(ductRoute(scene,fan).error,/fermée/,door.id);
      }
      door.fraction=1;
      assert.ok(ductRoute(scene,fan).doors?.has(door.id),door.id);
      fan.active=true;
      const result=solve(scene,scene.building.rooms.map(()=>20));
      assert.ok(result.converged,door.id);
      const exit=flow(result,'duct-'+fan.id);
      assert.equal(exit.b,null,door.id);
      assert.ok(exit.actualAB>0,door.id);
    }
  }
});

test('check every joint, forbid cutting corners and keep exterior tips on reload',()=>{
  const {scenario,entry,fan}=apartment();
  fan.position={x:8,y:8};
  fan.duct.joints=[sleeve(11,8)];
  const kitchen=scenario.building.openings.find(port=>port.id==='d-kitchen');
  assert.match(ductRoute(scenario,fan).error,/cuisine/);
  assert.equal(ductRoute(scenario,fan).closedDoor,kitchen.id);
  kitchen.fraction=.5;
  assert.deepEqual([...ductRoute(scenario,fan).doors],['d-kitchen','entry']);
  fan.active=true;
  const restored=load(save(scenario)).fans[0];
  assert.equal(restored.active,false);
  assert.equal(restored.duct.outlet.y,11);
  assert.equal(restored.duct.joints.length,1);
  entry.fraction=0;
  assert.throws(()=>save(scenario),/fermée/);
  entry.fraction=1;
  fan.duct.joints=[sleeve(10,8)];
  assert.match(ductRoute(scenario,fan).error,/mur/);
  fan.duct=sleeve(9,11);
  assert.match(ductRoute(scenario,fan).error,/porte ouverte/);
  scenario.building.openings.find(port=>port.id==='w-kitchen').fraction=1;
  fan.duct=sleeve(3,8);
  assert.match(ductRoute(scenario,fan).error,/porte ouverte/);
});

test('door counterflow and duct extract together, curtain isolates smoke, switching off stops the duct',()=>{
  const {scenario,entry,fan}=apartment();
  scenario.environment.indoorC=60;
  fan.speed=.2;
  fan.active=true;
  const engine=new Engine(scenario);
  const hall=scenario.building.rooms.findIndex(room=>room.id==='hall');
  engine.emitted=engine.masses[hall]=100;
  const advance=()=>{
    engine.configure(scenario);
    const state=engine.step(10);
    assert.ok(state.converged);
    assert.ok(Math.abs(state.massErrorG)<1e-7);
    assert.ok(state.massResidualKgS<1e-7);
    const door=flow(state,entry.id), duct=flow(state,'duct-'+fan.id);
    return {door,duct,smoke:outgoingSmoke(entry,door,state.rooms),
      plume:ductPlume(fan,duct,state.rooms,scenario.environment)};
  };
  const both=advance();
  assert.ok(both.smoke.outflow>0 && both.duct.ab>0);
  assert.equal(both.plume.puffs[0].y,11);
  assert.ok(both.plume.puffs.at(-1).y>11);
  entry.smokeStop=.75;
  const single=advance();
  assert.equal(single.smoke,undefined);
  assert.equal(single.door.ba,0);
  assert.ok(single.plume && single.duct.ab>0);
  assert.ok(Math.abs(single.door.ab-single.duct.ab)<1e-7);
  const exhausted=engine.exhausted;
  fan.active=false;
  const stopped=advance();
  assert.equal(stopped.plume,undefined);
  assert.equal(stopped.smoke,undefined);
  assert.equal(engine.exhausted,exhausted);
  delete entry.smokeStop;
  assert.ok(advance().smoke.outflow>0);
});

test('plume follows the last sleeve and needs both smoke and outward flow',()=>{
  const {scenario,fan}=apartment();
  fan.duct.joints=[sleeve(11,11)];
  fan.duct.outlet={x:12,y:11};
  fan.active=true;
  const exit={a:'hall',b:null,actualAB:.8};
  const plume=(concentration,rate=exit)=>ductPlume(fan,rate,{hall:{concentration}},scenario.environment);
  assert.equal(plume(0),undefined);
  assert.equal(plume(.5,{...exit,actualAB:0,actualBA:1}),undefined);
  assert.equal(plume(.5,{...exit,b:'living'}),undefined);
  const dense=plume(.3);
  assert.ok(dense.puffs.at(-1).x>12);
  assert.equal(dense.puffs.at(-1).y,11);
  assert.ok(dense.puffs[0].opacity>plume(.02).puffs[0].opacity);
  scenario.environment.windAngle=90;
  scenario.environment.windMPS=8;
  assert.ok(plume(.3).puffs.at(-1).y>11);
});
