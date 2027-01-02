const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');
const source = join(__dirname, '../src');
const app = readFileSync(join(source, 'app.js'), 'utf8');
const plans = readFileSync(join(source, 'residential-plans.js'), 'utf8');
const mount = app.lastIndexOf('\n  var Is = Pt(He(), 1);');
const { Engine, demo, examples, catalogue, save, load, geometry, view, replayExercise, recordExercise, restoreTick, checkpoint, railDuration,
  compareMetrics, createFire, resizeLevel, withBuildingOf, presetsForMode, matchingPlanMarks, airDensity, solve, sectionSmokeStyle, smokeGaugeState,
  vehicleFires, createVehicleFire, oxygenResponse, coYieldFactor, visibilityMetres,
  parkingStalls, parkedPosition, carHeading, setVehicle } = runInNewContext(
  plans+'\n'+app.slice(0,mount)+'\nreturn { Engine:ji,demo:stackDemo,examples:stackExamples,catalogue:Yi,save:X1,'+
  'load:loadScenarioForLibrary,geometry:sectionGeometry,view:readView,replayExercise,recordExercise,restoreTick,checkpoint,railDuration,'+
  'compareMetrics,createFire:D1,resizeLevel,withBuildingOf,presetsForMode,airDensity,matchingPlanMarks,solve:$s,sectionSmokeStyle,smokeGaugeState,vehicleFires,createVehicleFire,oxygenResponse,coYieldFactor,visibilityMetres,parkingStalls,parkedPosition,carHeading,setVehicle};})();', {structuredClone});
const close = (a,b,epsilon=1e-6) => assert.ok(Math.abs(a-b)<epsilon,a+' vs '+b);
function balanced(snapshot) {
  assert.ok(snapshot.converged);
  assert.ok(snapshot.massResidualKgS<1e-7);
  for(const id of Object.keys(snapshot.rooms)) {
    const sum=snapshot.flows.reduce((s,f)=>s+f.kgS*((id===f.a)-(id===f.b)),0);
    close(sum,0,1e-7);
  }
  for (const error of [snapshot.massErrorG,snapshot.co.massErrorG,snapshot.combustion.oxygenErrorKg]) close(error,0,1e-7);
}
test('hydrostatic gradient and a two-orifice column match the analytic series solution',()=>{
  const s=demo('low');
  const [link,low,high]=s.building.openings;
  low.height=high.height=.4;
  const a=new Engine(s).snapshot();
  const outside=101325/(287.05*268.15),inside=101325/(287.05*293.15);
  close(airDensity(20),inside);
  close(a.rooms['stair-0'].gradient,9.81*(outside-inside));
  const dp=9.81*(outside-inside)*(3+high.sill-low.sill);
  const resistance=(o,rho)=>1/(2*rho*(.62*o.width*o.height)**2);
  const expected=Math.sqrt(dp/(resistance(low,outside)+resistance(link,inside)+resistance(high,inside)));
  close(a.flows[0].kgS,expected,1e-5);
  close(a.flows[0].actualNet,expected/inside,1e-5);
  s.environment.discharge=.31;
  close(new Engine(s).snapshot().flows[0].kgS,expected/2,1e-5);
  balanced(a);
});
test('winter, inverse stack, height, extraction, absence of a fictitious neutral plane',()=>{
  const rates={};
  for(const key in examples){
    const s=load(save(demo(key)));
    if(key==='mechanical'){
      assert.equal(s.fans[0].active,false);
      s.fans[0].active=true;
    }
    const engine=new Engine(s),a=engine.snapshot();
    const col=a.stack.columns[0];
    rates[key]=col.rates[0];
    balanced(a);
    assert.ok(col.roots.every(root=>root.z>=0 && root.z<=a.stack.height));
    if(['balance','sealed','mechanical'].includes(key))assert.equal(col.roots.length,0);
    if(key==='winter'){
      assert.ok(col.roots.length);
      for(const {id,z} of col.roots) {
        const r=s.building.rooms.find(room=>room.id===id);
        close(a.rooms[id].pressurePa+a.rooms[id].gradient*(z-r.elevation-r.height/2),0);
      }
    }
    const later=engine.step(100);
    balanced(later);
    if(['balance','sealed'].includes(key))
      assert.ok(later.flows.every(flow=>Math.abs(flow.kgS)<1e-7));
    if(key==='winter')assert.ok(later.rooms['stair-0'].temperatureC<20);
  }
  assert.ok(rates.winter>0 && rates.summer<0 && rates.mechanical<0);
  assert.ok(rates.low<rates.medium && rates.medium<rates.high);
});
test('finite pressure near zero, isolated rooms and opposing streams in one tall doorway',()=>{
  const s=demo('sealed');
  s.building.openings.find(o=>o.id==='in-0').fraction=1;
  const a=new Engine(s).snapshot();
  balanced(a);
  const door=a.flows.find(flow=>flow.id==='in-0');
  assert.ok(door.actualAB>0 && door.actualBA>0);
  close(door.kgS,0);
  s.environment.stack=false;
  assert.ok(new Engine(s).snapshot().flows.every(f=>!f.actualAB&&!f.actualBA));
  s.environment.stack=true;
  s.environment.temperatureC=20+1e-10;
  s.building.openings.forEach(port=>port.width=0);
  const net=solve(s,[20,20,20,20],[Infinity,NaN,8,9]);
  assert.ok(net.pressures.every(p=>p===0));
});
test('changing outside temperature does not reset room heat, fire, oxygen or time',()=>{
  const s=demo('sealed');
  s.fires.push(createFire(s,{x:5,y:4},'stair-0',0));
  const engine=new Engine(s),a=engine.step(40);
  s.environment.temperatureC=45;
  s.environment.indoorC=0;
  engine.configure(s);
  const b=engine.snapshot();
  close(a.rooms['stair-0'].temperatureC,b.rooms['stair-0'].temperatureC);
  close(a.rooms['stair-0'].thermal.upperC,b.rooms['stair-0'].thermal.upperC);
  close(a.time,b.time);
  assert.equal(a.massG,b.massG);
  assert.equal(a.rooms['stair-0'].oxygenKg,b.rooms['stair-0'].oxygenKg);
  assert.ok(a.rooms['stair-0'].temperatureC>20);
  balanced(b);
});
test('all 27 situations survive projection, view changes, import and deterministic play',()=>{
  let count=0;
  for(const preset of catalogue)for(const key in preset.situations){
    const s=preset.create(key);
    s.view=view({mode:'3d',orientation:'cross',position:.42,split:.72,numbers:false,particles:false});
    s.environment.discharge=.57;
    const loaded=load(save(s));
    assert.deepEqual(loaded.view,s.view);
    assert.equal(loaded.environment.discharge,.57);
    const engine=new Engine(loaded), other=new Engine(loaded);
    for(const orientation of ['auto','long','cross']){
      const g=geometry(loaded,{...s.view,orientation});
      if(orientation==='auto')assert.equal(g.byRoom.size,loaded.building.rooms.length);
      assert.ok(g.boxes.every(b=>b.w>0&&b.h>0&&Number.isFinite(b.x+b.y)));
      engine.step(2);
    }
    const actual=engine.snapshot();
    assert.deepEqual(actual,other.step(6));
    balanced(actual); count++;
  }
  assert.equal(count,27);
});
test('old JSON keeps its heights and defaults to the old starting temperature',()=>{
  const s=demo('low');
  delete s.environment.stack;delete s.environment.discharge;delete s.environment.indoorC;delete s.view;
  s.environment.temperatureC=18;
  delete s.building.rooms[0].height;
  const loaded=load(JSON.stringify(s));
  assert.equal(loaded.building.rooms[0].height,2.5);
  assert.equal(loaded.environment.indoorC,18);
  assert.equal(loaded.view.mode,'plan');
  resizeLevel(loaded.building,0,2.75);
  resizeLevel(loaded.building,0,4);
  assert.equal(load(save(loaded)).building.rooms[0].height,2.75);
});
test('replay applies the same timed actions to both cases, leaving the live snapshot intact',async()=>{
  const start=demo('winter'),engine=new Engine(start);
  const log={initial:start,actions:[]};
  for(const tick of [12,30,40]){
    engine.step(tick-engine.ticks);
    const before=engine.scenario;
    const next=structuredClone(before);
    if(tick===12)next.fires.push(createFire(next,{x:6,y:4},'stair-0',0));
    if(tick===30)next.environment.windMPS=1;
    if(tick===40)next.building.openings.at(-1).fraction=.35;
    engine.configure(next); recordExercise(log,tick,before,engine.scenario);
  }
  const live=engine.step(10);
  const result=await replayExercise(log,50,true);
  assert.deepEqual(result.rows,compareMetrics(engine.scenario,live).rows);
  const off=await replayExercise(log,50,false);
  assert.equal(result.time,off.time);
  assert.notDeepEqual(result.links,off.links);
  assert.deepEqual(live,engine.snapshot());
  assert.ok(result.rows.some(row=>row.level>0 && row.mass>0));
});
test('the automatic section associates an outdoor fan with its captured portal',()=>{
  const s=catalogue.find(p=>p.id==='housing-true-true').create('housing-true-true-fire');
  s.building.openings.find(port=>port.id==='entry-0').fraction=1;
  const stopped=geometry(s,view());
  assert.equal(s.fans[0].active,false);
  s.fans[0].active=true;
  const snapshot=new Engine(s).snapshot(),g=geometry(s,view());
  const intake=s.building.openings.find(p=>p.id===snapshot.captures[0].openingId);
  for(const cut of [stopped,g])
    assert.ok(cut.byRoom.get(intake.a??intake.b).items.some(i=>i.type==='fan'&&i.outside));
});
test('extreme weather and two fires keep air, tracers and replay finite',()=>{
  const s=demo('high');
  s.environment.windMPS=20;
  s.environment.windAngle=90;
  s.environment.temperatureC=-20;
  s.fires.push(createFire(s,{x:5,y:4},'stair-0',0));
  s.fires.push(createFire(s,{x:7,y:4},'stair-4',4));
  const engine=new Engine(s);
  for(let i=0;i<4;i++){
    const snap=engine.step(100);
    assert.equal(engine.unbalanced,undefined);
    assert.ok(Object.values(snap.rooms).every(r=>Number.isFinite(r.pressurePa+r.temperatureC+r.coPPM)&&r.oxygenKg>=0));
    balanced(snap);
    s.environment.windAngle=(s.environment.windAngle+180)%360;
    engine.configure(s);
  }
});
test('an open stair exchanges air in a closed column only with an unstable density gradient',()=>{
  const s=demo('sealed');
  const unstable=solve(s,[50,20,20,20]);
  assert.ok(unstable.converged);
  const link=unstable.flows[0];
  assert.ok(link.actualAB>.005 && link.actualBA>.005);
  close(link.kgS,0);
  close(link.actualAB*airDensity(50),link.actualBA*airDensity(20));
  for (const flow of solve(s,[10,20,20,20]).flows) {
    close(flow.actualAB,0);close(flow.actualBA,0);
  }
  s.environment.stack=false;
  close(solve(s,[50,20,20,20]).flows[0].exchange,0);
  s.environment.stack=true;
  s.building.openings[0].fraction=0;
  close(solve(s,[50,20,20,20]).flows[0].exchange,0);
});
test('smoke rises through open stairs in housing, garages and residences, without leaking through a sealed landing door',()=>{
  for(const [number,room] of [[2,'stair-1'],[3,'stair-2'],[4,'stair-2'],[5,'stair-2'],[7,'stair-a--1'],[8,'f0-A-stair'],[9,'f-1-stair']]){
    const preset=catalogue[number-1],s=preset.create(Object.keys(preset.situations)[number===8?2:1]);
    const open=id=>{s.building.openings.find(port=>port.id===id).fraction=1;};
    if(number<=5 && number!==3)open('door-a-0');
    if(number<=3){
      const level=s.fires[0].floor;
      const barrier=s.building.openings.find(port=>port.id==='stair-door-'+level);
      barrier.fraction=0;
      const closed=new Engine(s).step(300);
      assert.ok(closed.rooms['landing-'+level].massG>0);
      assert.equal(closed.rooms['stair-'+level].massG,0);
      barrier.fraction=1;
    }
    const engine=new Engine(s),snapshot=engine.step(1200);
    assert.ok(snapshot.rooms[room].massG>0,room);
    assert.ok(snapshot.rooms[room].coPPM>0,room);
    assert.equal(engine.unbalanced,undefined);
    balanced(snapshot);
  }
});
test('optical density and spread in the section grow smoothly from clean air to heavy smoke',()=>{
  const clear=sectionSmokeStyle(0);
  assert.equal(clear.opacity,0);
  let prev=clear;
  for (const value of [.0005,.002,.01,.05,.15,.4,1]){
    const style=sectionSmokeStyle(value);
    assert.ok(style.opacity>prev.opacity && style.opacity<=1);
    assert.ok(style.spread>prev.spread && style.spread<=1);
    prev=style;
  }
});
test('the vehicle lift stays clear after import and both living rooms flank each residential core',()=>{
  for(const situation of Object.keys(catalogue[8].situations)){
    const s=catalogue[8].create(situation);
    const bays=plan=>Array.from(plan.building.rooms.filter(r=>r.bays).flatMap(r=>r.bays.map(b=>b.number))).sort((a,b)=>a-b);
    const expected=[1,2,3,4,5,6,8,9,10,11,12,13,14,15,16,18,19,20];
    assert.deepEqual(bays(s),expected);
    for(const r of s.building.rooms.filter(r=>r.bays))r.bays.push({...r.bays[0],number:r.floor===-1?7:17});
    assert.deepEqual(bays(load(JSON.stringify(s))),expected);
  }
  for(const situation of Object.keys(catalogue[7].situations)){
    const s=catalogue[7].create(situation);
    const {byRoom}=geometry(s,view());
    for(const level of [0,1,2])for(const building of ['A','B']){
      const box=key=>byRoom.get('f'+level+'-'+building+'-'+key);
      assert.ok(box('left-day').x<box('stair').x);
      assert.ok(box('stair').x<box('right-day').x);
    }
  }
});

test('RAMA uses clear container dimensions, two storey connections and both longitudinal sections',()=>{
  const preset=catalogue.find(p=>p.id==='rama');
  const s=load(save(preset.create()));
  assert.deepEqual(Object.keys(preset.situations),['rama-start']);
  assert.equal(s.situation,'rama-start');
  assert.ok(s.building.openings.every(o=>o.permanentlyOpen || o.route || o.fraction===0));
  assert.equal(s.thermalStudy,'rama');
  assert.equal(s.view.mode,'plan');
  assert.equal(view({mode:'dual'}).mode,'dual');
  for(const mode of ['section','both'])assert.equal(view({mode}).mode,'plan');
  assert.equal(s.fires.length,2);
  assert.deepEqual(Array.from(s.fires.filter(f=>f.active),f=>f.roomId),['f0-isolated']);
  assert.ok(s.fires.every(f=>f.rama.pallets===2));
  assert.equal(s.building.rooms.length,9);
  for(const r of s.building.rooms) {
    const raise=r.id==='f0-isolated' ? .6 : 0;
    close(r.height,2.39-raise);
    close(r.elevation,2.591*r.floor+raise);
  }
  const cell=s.building.rooms.find(r=>r.id==='f0-isolated'), cellDoor=s.building.openings.find(o=>o.id==='f0-opening-isolation');
  close(cell.width*cell.depth*cell.height,2.24*2.24*1.79);
  assert.equal(cellDoor.a,cell.id);
  close(cell.elevation+cellDoor.sill,.6);
  close(cellDoor.height,1.4);
  const front=geometry(s,{...s.view,position:.72}), rear=geometry(s,s.view);
  close(front.byRoom.get('f1-hall').w/front.scale,7.115);
  close(front.byRoom.get('f2-tower').w/front.scale,2.24);
  close(front.byRoom.get('f0-south').w/front.scale,9.80);
  close(front.byRoom.get('f2-tower').group[0].depth,5.86);
  assert.equal(front.byRoom.get('f0-south').items[0].item.id,s.fires[0].id);
  assert.equal(rear.byRoom.get('f0-isolated').items[0].item.id,s.fires[1].id);
  assert.equal(s.building.openings.filter(o=>o.kind==='window').length,4);
  assert.ok(rear.byRoom.has('f0-north') && !front.byRoom.has('f0-north'));
  assert.ok(rear.byRoom.has('f1-stairs') && !front.byRoom.has('f1-stairs'));
  assert.equal(s.building.openings.filter(o=>o.route==='stair').length,2);
  s.fires[1].active=false;
  const cold=new Engine(s).step(100);
  close(cold.massG,0);
  balanced(cold);
});

test('RAMA starts on the isolated fire alone and scales both wood yields with actual consumption',()=>{
  const s=load(save(catalogue.find(p=>p.id==='rama').create()));
  const [south,isolated]=s.fires;
  const engine=new Engine(s);
  const budget=2*25*17.2*(1-.059);
  close(engine.snapshot().combustion.fires[isolated.id].fuelRemainingMJ,budget);
  const first=engine.step(1);
  close(first.combustion.fires[isolated.id].powerKW,.04);
  assert.equal(first.combustion.fires[isolated.id].phase,'Allumage');
  const result=engine.step(299);
  balanced(result);
  const burning=result.combustion.fires[isolated.id], off=result.combustion.fires[south.id];
  assert.ok(burning.powerKW>0 && burning.powerKW<800);
  assert.equal(burning.phase,'Croissance');
  assert.ok(burning.powerKW>.04 && burning.powerKW<72);
  const consumedKg=(budget-burning.fuelRemainingMJ)/17.2;
  close(result.emittedG,consumedKg*3.3);
  close(result.co.emittedG,consumedKg*31);
  close(burning.coGPS,burning.powerKW*31/17200);
  close(burning.smokeGPS,burning.powerKW*3.3/17200);
  close(burning.roomHeatKW,burning.powerKW*.2);
  close(result.rooms[south.roomId].coPPM,0);
  close(result.rooms[south.roomId].massG,0);
  close(off.fuelRemainingMJ,budget);
  for(const key of ['powerKW','roomHeatKW','coGPS','smokeGPS'])close(off[key],0);
  isolated.rama.pallets=3;
  engine.configure(load(save(s)));
  close(engine.snapshot().combustion.fires[isolated.id].fuelRemainingMJ,burning.fuelRemainingMJ+budget/2);
  isolated.active=false;
  engine.configure(s);
  const stopped=engine.step(10);
  close(stopped.co.emittedG,result.co.emittedG);
  close(stopped.emittedG,result.emittedG);
  close(stopped.combustion.fires[isolated.id].coGPS,0);
});

test('RAMA validates pallet counts and preserves the independent manual settings in old and new exercises',()=>{
  const s=catalogue.find(p=>p.id==='rama').create();
  const fire=s.fires[1];
  for(const count of [0,-1,1.5,9999,'2',null]){
    fire.rama.pallets=count;
    assert.throws(()=>load(JSON.stringify(s)),/nombre de palettes/);
  }
  delete fire.rama.progressive; // Saved v0.25.0 profile
  fire.rama.pallets=1;
  fire.fuelMJ=95;
  fire.smokeGPS=.7;
  s.coModel={sources:[{fireId:fire.id,emissionGPerS:.8,reference:'Exercice manuel'}]};
  const wood=new Engine(load(save(s))).step(1).combustion.fires[fire.id];
  close(wood.fuelRemainingMJ,404.63-.08);
  close(wood.coGPS,800*31/17200);
  close(wood.smokeGPS,800*3.3/17200);
  for(const profile of [{heatPct:20,pallets:1,manual:true},{heatPct:20}]){
    fire.rama=profile;
    const manual=new Engine(load(save(s))).step(1).combustion.fires[fire.id];
    close(manual.fuelRemainingMJ,95-.08);
    close(manual.coGPS,.8);
    close(manual.smokeGPS,.7);
  }
});

test('RAMA locates both sources on the ground floor and balances their heat, smoke, oxygen and CO',()=>{
  const s=catalogue.find(p=>p.id==='rama').create();
  for(const fire of s.fires)fire.active=true;
  for(const port of s.building.openings)
    if(port.kind==='door' && port.b && port.a!=='f0-isolated')port.fraction=1;
  const [open,closed]=s.fires;
  assert.ok(open.active && closed.active && open.floor===0 && closed.floor===0);
  assert.equal(open.roomId,'f0-south');
  assert.equal(closed.roomId,'f0-isolated');
  const engine=new Engine(s);
  const first=engine.step(1);
  for(const fire of s.fires){
    const f=first.combustion.fires[fire.id];
    close(f.powerKW,.04);
    close(f.roomHeatKW,f.powerKW*.2);
    close(f.roomSmokeGPS,f.powerKW*3.3/17200);
    close(f.coGPS,f.powerKW*31/17200);
  }
  close(first.massG,(.04+.04)*.1*3.3/17200);
  close(first.co.massG,(.04+.04)*.1*31/17200);
  close(first.exhaustedG,0);
  const result=engine.step(599);
  balanced(result);
  assert.ok(result.rooms['f1-stairs'].massG>0);
  for(const fire of s.fires) {
    assert.ok(result.rooms[fire.roomId].thermal.upperC>s.environment.indoorC);
    assert.ok(result.combustion.fires[fire.id].powerKW<fire.powerKW);
  }
});

test('RAMA isolation door swings into the north container and transfers stored products only when open',()=>{
  const s=load(save(catalogue.find(p=>p.id==='rama').create()));
  const door=s.building.openings.find(o=>o.id==='f0-opening-isolation');
  assert.equal(door.a,'f0-isolated');
  assert.equal(door.b,'f0-north');
  assert.equal(door.swingInto,door.b);
  assert.equal(door.fraction,0);
  s.fires[1].active=true;
  const engine=new Engine(s);
  const before=engine.step(150);
  balanced(before);
  close(before.massG,before.rooms[door.a].massG);
  close(before.exhaustedG,0);
  close(before.co.exhaustedG,0);
  close(before.rooms[door.b].coPPM,0);
  assert.ok(before.rooms[door.a].oxygenVolumePercent<20.9);
  door.fraction=1;
  engine.configure(load(save(s)));
  const opened=engine.step(150);
  balanced(opened);
  assert.ok(opened.rooms[door.b].massG>0 && opened.rooms[door.b].coPPM>0);
  // Compare at equal times to account for heat loss to the cooler outdoors.
  const control=new Engine({...s,building:{...s.building,openings:s.building.openings.map(o=>o===door?{...o,fraction:0}:o)}}).step(300);
  assert.ok(opened.rooms[door.b].temperatureC>control.rooms[door.b].temperatureC);
  close(opened.exhaustedG,0);
  door.fraction=0;
  engine.configure(s);
  const shut=engine.step(150);
  balanced(shut);
  close(shut.rooms[door.a].massG-opened.rooms[door.a].massG,shut.emittedG-opened.emittedG);
  close(shut.flows.find(flow=>flow.id===door.id).actualAB,0);
  Object.assign(s.fires[1].rama,{closed:true,releasePct:0});
  assert.throws(()=>load(JSON.stringify(s)),/foyer RAMA/);
});

test('legacy RAMA exercises retain the user-defined direct discharge into a flue',()=>{
  const source=readFileSync(join(__dirname,'../ECASMOKE-v0.24.0.html'),'utf8');
  const start=source.indexOf('<script>"use strict";')+8;
  const stop=source.lastIndexOf('  var Is = Pt(He(), 1);');
  const json=runInNewContext(plans+'\n'+source.slice(start,stop)+"return X1(Yi.find(p=>p.id==='rama').create('rama-open'));})();");
  const s=load(json);
  const [open,closed]=s.fires;
  open.active=false;
  closed.rama.heatPct=35;
  const isolated=new Engine(s).step(100);
  balanced(isolated);
  close(isolated.massG,0);
  const heatingOnly=smokeGaugeState(s.fires,isolated);
  assert.equal(heatingOnly.fire.label,"Chaleur sans fumée");
  assert.equal(heatingOnly.green,false);
  close(isolated.co.massG,0);
  assert.ok(isolated.co.exhaustedG>0 && isolated.exhaustedG>0);
  const reading=isolated.combustion.fires[closed.id];
  close(reading.roomHeatKW,reading.powerKW*.35);
  closed.rama.releasePct=25;
  const partial=new Engine(load(save(s))).step(1);
  close(partial.massG,partial.emittedG*.25);
  close(partial.co.massG,partial.co.emittedG*.25);
  balanced(partial);
  closed.rama.heatPct=0;
  const smokeOnly=smokeGaugeState(s.fires,new Engine(s).step(1));
  assert.equal(smokeOnly.fire.label,"Fumée sans chaleur");
  assert.equal(smokeOnly.green,false);
  closed.rama.releasePct=101;
  assert.throws(()=>load(JSON.stringify(s)),/fumées/);
});

test('RAMA progression follows each fire clock, oxygen limits and the remaining reserve',()=>{
  const s=catalogue.find(p=>p.id==='rama').create();
  const [south,cell]=s.fires;
  const engine=new Engine(s);
  const atPeak=engine.step(1010);
  assert.equal(atPeak.combustion.fires[cell.id].phase,'Plein développement');
  assert.ok(atPeak.combustion.fires[cell.id].powerKW<800);
  south.active=true;
  engine.configure(s);
  close(engine.step().combustion.fires[south.id].powerKW,.04);
  const saved=engine.combustion.burningSeconds.get(cell.id);
  cell.active=false;
  engine.configure(s);
  engine.step(20);
  close(engine.combustion.burningSeconds.get(cell.id),saved);
  cell.active=true;
  engine.configure(s);
  engine.combustion.fuelUsedKJ.set(cell.id,809260*.95);
  const late=engine.step();
  assert.equal(late.combustion.fires[cell.id].phase,'Décroissance');
  assert.ok(late.combustion.fires[cell.id].powerKW<atPeak.combustion.fires[cell.id].powerKW*.51);
  balanced(late);
});

test('Every standard A starts empty with closed doors and garage while fixed links stay open',()=>{
  for (const preset of catalogue.slice(0,9)) {
    const s=load(save(preset.create()));
    assert.equal(s.situation,Object.keys(preset.situations)[0]);
    assert.equal(s.fires.length,0);
    assert.equal(s.fans.length,0);
    for(const o of s.building.openings) {
      if((preset.id==='housing-true-true' && o.id==='stair-door-0')||/fire-door/.test(o.id)||o.permanentlyOpen||['lightwell','partition','vertical'].includes(o.kind))assert.equal(o.fraction,1,o.id);
      else assert.equal(o.fraction,0,o.id);
    }
  }
});
test('02 B and C start in the kitchen and on the sofa on R+1, with roof failure confined to C',()=>{
  const preset=catalogue.find(p=>p.id==='housing-true-true');
  const [start,b,c]=Object.keys(preset.situations);
  assert.equal(preset.create(start).fires.length,0);
  for (const key of [start,b,c]) {
    const doors=preset.create(key).building.openings;
    assert.equal(doors.find(o=>o.id==='entry-0').fraction,0);
    assert.equal(doors.find(o=>o.id==='stair-door-0').fraction,1);
  }
  const normal=load(save(preset.create(b)));
  const failed=load(save(preset.create(c)));
  assert.deepEqual(normal.building.rooms,failed.building.rooms);
  const roof=s=>s.building.openings.find(o=>o.id==='roof');
  for(const scene of [normal,failed]){
    assert.equal(scene.fires.length,1);
    const [fire]=scene.fires;
    assert.ok(fire.active && fire.floor===1);
    assert.equal(fire.roomId,scene===failed?'west-1-hall':'east-1-hall');
    if(scene===normal) assert.ok(fire.position.x>16.2 && fire.position.x<19 && fire.position.y>2 && fire.position.y<6);
    else assert.ok(fire.position.x>4.78 && fire.position.x<7.05 && fire.position.y>7.15 && fire.position.y<8.33);
    for(const [id,fraction] of [['inside-west-1-bed',0],['door-a-1',scene===failed?1:0],['door-b-1',scene===failed?0:1],['stair-door-1',1],['roof',0]])
      assert.equal(scene.building.openings.find(port=>port.id===id).fraction,fraction,id);
    const engine=new Engine(scene);
    const initial=engine.step(300);
    balanced(initial);
    assert.equal(initial.rooms[scene===failed?'east-1-hall':'west-1-hall'].massG,0);
    for(const id of ['landing-1','stair-1','stair-2'])assert.ok(initial.rooms[id].massG>0,id);
    // Connect the stair to the entrance so an operational roof vent has make-up air.
    scene.building.openings.find(port=>port.id==='entry-0').fraction=1;
    for(const fraction of [.5,1]){
      roof(scene).fraction=fraction;
      const expected=scene===failed ? 0 : fraction;
      engine.configure(scene);
      assert.equal(roof(engine.scenario).fraction,expected);
      assert.equal(roof(load(JSON.stringify(scene))).fraction,expected);
      const state=engine.step(10);
      balanced(state);
      const flow=state.flows.find(port=>port.id==='roof');
      assert.equal(flow.ab+flow.ba>0,scene===normal);
    }
  }
});

for(const id of ['parking-3-false','parking-1-false'])test(id+' C passes smoke to the parking until the curtain blocks it, then extracts through the duct',()=>{
  const preset=catalogue.find(p=>p.id===id);
  const scene=load(save(preset.create(Object.keys(preset.situations)[2])));
  assert.equal(scene.fans.length,0);
  assert.equal(scene.building.openings.find(o=>o.id==='entry--1').fraction,0);
  const door=scene.building.openings.find(port=>port.id==='blind-door--1');
  assert.equal(door.fraction,1);
  const engine=new Engine(scene);
  const open=engine.step(300);
  balanced(open);
  assert.ok(open.rooms['parking--1'].massG>0);
  door.smokeStop=.75;
  engine.configure(scene);
  const stopped=engine.step(20);
  balanced(stopped);
  assert.equal(stopped.flows.find(f=>f.id===door.id).ba,0);
  assert.ok(stopped.rooms['parking--1'].massG>0);
  scene.building.openings.find(o=>o.id==='entry--1').fraction=1;
  const sleeve=(x,y)=>({outlet:{x,y},floor:-1,length:10});
  scene.fans=[{id:'fan-1',model:'mt236',floor:-1,position:{x:24,y:4},angle:163,active:true,
    nominalM3H:43000,speed:.8,pressurePa:80,cone:40,duct:{...sleeve(13,19),joints:[sleeve(20.5,5.4),sleeve(13,8.8)]}}];
  engine.configure(scene);
  const extracting=engine.step(100);
  balanced(extracting);
  const passage=extracting.flows.find(f=>f.id===door.id);
  const duct=extracting.flows.find(f=>f.id==='duct-'+scene.fans[0].id);
  assert.equal(passage.ba,0);
  assert.equal(duct.b,null);
  assert.ok(duct.ab>0);
  close(passage.ab,duct.ab);
  const clean=new Engine(scene).step(200);
  balanced(clean);
  assert.equal(clean.rooms['parking--1'].massG,0);
  assert.ok(clean.exhaustedG>0);
});

test('03 has its blind room on R-1 only, and the former one-storey parking still loads',()=>{
  const scene=catalogue.find(p=>p.id==='parking-3-false').create();
  assert.equal(scene.building.rooms.filter(room=>room.name==='Local borgne').map(room=>room.floor).join(),'-1');
  const former=catalogue.find(p=>p.id==='parking-1-false');
  assert.equal(former.number,null);
  assert.equal(load(save(former.create('parking-1-false-blind'))).building.rooms.length,4);
  const numbers=catalogue.filter(p=>p.number).map(p=>p.number);
  assert.equal(numbers.join(),'1,2,3,4,5,6,10');
});

test('Standard and Exercices share each building, not its openings, fires or fans',()=>{
  const plain=value=>JSON.parse(JSON.stringify(value));
  const fixed=({rooms,walls,openings})=>plain({rooms,walls,openings:openings.map(({fraction,smokeStop,...port})=>port)});
  for(const exercise of presetsForMode('exercise')) {
    const standard=presetsForMode('standard').find(p=>p.id===exercise.id).create();
    for(const key of Object.keys(exercise.situations)) {
      const scene=exercise.create(key), before=plain(scene);
      assert.deepEqual(fixed(scene.building),fixed(standard.building),key);
      assert.deepEqual(plain(withBuildingOf(scene,standard)),before);
      const source=exercise.create(key), level=Math.max(...source.building.rooms.map(r=>r.floor??0));
      source.fans=[];source.fires=[];
      const heights=new Set(source.building.rooms.filter(r=>(r.floor??0)===level).map(r=>r.height));
      assert.equal(heights.size,1);
      const height=[...heights][0]+.1;
      resizeLevel(source.building,level,height);
      const shared=load(save(withBuildingOf(scene,source)));
      assert.deepEqual(plain(shared.building.rooms),plain(source.building.rooms),key);
      assert.deepEqual(plain(shared.fires),before.fires);
      assert.deepEqual(plain(shared.building.openings.map(o=>o.fraction)),before.building.openings.map(o=>o.fraction));
      const back=plain(withBuildingOf(shared,exercise.create(key)).building);assert.deepEqual(back,before.building,'and back');
    }
  }
});

test('03 A and B transfer products through ramps alone, and a ramp cannot be closed',()=>{
  const preset=catalogue.find(p=>p.id==='parking-3-false');
  for(const key of Object.keys(preset.situations).slice(0,2)){
    const scene=load(save(preset.create(key)));
    if(!scene.fires.length)scene.fires=preset.create('parking-3-false-fire').fires;
    for(const port of scene.building.openings)if(port.kind==='door')port.fraction=0;
    const state=new Engine(scene).step(600);
    balanced(state);
    for(const floor of [-2,-1]){
      const room=state.rooms['parking-'+floor];
      assert.ok(room.massG>.001 && room.coPPM>0);
      const flow=state.flows.find(f=>f.id==='parking-link-'+(floor-1));
      assert.ok(flow.ab>0 && flow.ba>0);
    }
    scene.building.openings.find(o=>o.id==='parking-link--2').fraction=0;
    assert.equal(JSON.stringify(new Engine(scene).step(600).rooms),JSON.stringify(state.rooms));
    assert.equal(load(save(scene)).building.openings.find(o=>o.id==='parking-link--2').fraction,1);
  }
});

test('04 B and C have one fire, one open door and transport smoke to the requested stair only',()=>{
  for(const [key,room,door,side] of [
    ['laundry','f-1-B-laundry','f-1-opening-B-laundry-door','B'],
    ['p2','f-1-parking','f-1-opening-parking-A','A'],
  ]){
    const scenario=load(save(catalogue[7].create(key)));
    assert.equal(scenario.fans.length,0);
    assert.equal(scenario.fires.length,1);
    const [fire]=scenario.fires;
    assert.ok(fire.active && fire.roomId===room && fire.floor===-1);
    const doors=scenario.building.openings.filter(o=>o.kind==='door'&&o.fraction);
    assert.equal(doors.length,1);
    assert.equal(doors[0].id,door);
    assert.equal(doors[0].fraction,1);
    if(key==='p2'){
      const bay=scenario.building.rooms.find(r=>r.id===room).bays.find(b=>b.number===2);
      close(fire.position.x,bay.x+bay.width/2);
      close(fire.position.y,bay.y+bay.depth/2);
    }
    const result=new Engine(scenario).step(300);
    balanced(result);
    for(const building of ['A','B']){
      const stair=result.rooms['f0-'+building+'-stair'];
      assert.equal(stair.massG>0,building===side);
      assert.equal(stair.coPPM>0,building===side);
    }
  }
});

test('fans require manual activation in every preset, demonstration and imported exercise',()=>{
  const scenarios=catalogue.flatMap(p=>Object.keys(p.situations).map(key=>p.create(key)));
  scenarios.push(...Object.keys(examples).map(key=>demo(key)));
  let count=0;
  for(const s of scenarios) {
    if(!s.fans.length)continue;
    count+=s.fans.length;
    for(const f of s.fans)assert.equal(f.active,false);
    const engine=new Engine(s);
    const off=engine.step(10);
    for(const capture of off.captures){
      assert.equal(capture.head,0);
      assert.equal(capture.freeFlow,0);
      assert.equal(capture.openingId,null);
    }
    assert.ok(!off.flows.some(flow=>flow.mechanical));
    const manual=s.fans[0];
    manual.active=true;
    const entry=s.building.openings.find(port=>port.id==='entry-0');
    if(entry && s.situation?.startsWith('housing-true-true-')) {
      engine.configure(s);
      assert.equal(engine.step(1).captures[0].head,0);
      entry.fraction=1;
    }
    engine.configure(s);
    assert.ok(engine.step(1).captures[0].head>0);
    const restored=load(save(s));
    assert.equal(restored.fans[0].active,false);
    assert.equal(manual.active,true);
    assert.equal(restored.fans[0].angle,manual.angle);
    assert.equal(restored.fans[0].speed,manual.speed);
  }
  assert.ok(count>=4);
});

test('the time rail restores physical state and only actions through the requested tick',()=>{
  const start=demo('winter'), engine=new Engine(start), log={initial:start,actions:[]};
  const points=[];
  for(const tick of [10,100,123,137]){
    engine.step(tick-engine.ticks);
    if(tick===100)points.push(checkpoint(engine,log));
    const before=engine.scenario, next=structuredClone(before);
    if(tick===10)next.fires.push(createFire(next,{x:6,y:4},'stair-0',0));
    if(tick===100)next.environment.windMPS=1;
    if(tick===123)next.building.openings.at(-1).fraction=.35;
    if(tick===137)next.fires=[];
    engine.configure(next);
    recordExercise(log,tick,before,engine.scenario);
  }
  for(const tick of [0,9,10,99,100,122,123,136,137,152]){
    const fromStart=restoreTick(log,[],tick), fromPoint=restoreTick(log,points,tick);
    assert.equal(fromPoint.scenario.fires.length,Number(tick>=10 && tick<137));
    assert.deepEqual(JSON.stringify(fromPoint.snapshot()),JSON.stringify(fromStart.snapshot()));
  }
  assert.equal(points[0].state.ticks,100);
});

test('the rail starts at fifteen minutes and always leaves room ahead',()=>{
  assert.deepEqual([0,300,900,900.1,1200,1200.1].map(railDuration),[900,900,1200,1200,1500,1500]);
});

test('CO yield rises without a jump as oxygen falls, up to 0.24 g/g',()=>{
  for(const yieldG of [20,31]){
    close(coYieldFactor(20.9,yieldG),1);
    close(coYieldFactor(18,yieldG),1);
    close(coYieldFactor(12,yieldG)*yieldG,240);
    close(coYieldFactor(0,yieldG)*yieldG,240);
    let previous=1;
    for(let oxygen=20;oxygen>=8;oxygen-=.01){
      const factor=coYieldFactor(oxygen,yieldG);
      assert.ok(factor>=previous && factor-previous<.05);
      previous=factor;
    }
  }
});

test('a closed room starves the flames, keeps embers and lets the fire recover with air',()=>{
  close(oxygenResponse(20.9,1,12).factor,1);
  const embers=oxygenResponse(11,.5,12);
  assert.ok(embers.embers);
  close(embers.factor,.01);
  // The former law is kept when the limit is zero.
  close(oxygenResponse(8,.4,0).factor,.16);
  const s=load(save(catalogue.find(p=>p.id==='apartment').create('apartment-fire')));
  const [fire]=s.fires;
  fire.fuelMJ=1e5;
  for(const opening of s.building.openings)opening.fraction=0;
  const engine=new Engine(s), low=engine.step(9000);
  balanced(low);
  assert.ok(low.combustion.fires[fire.id].embers);
  assert.ok(low.combustion.fires[fire.id].powerKW<=.02*fire.powerKW);
  assert.equal(smokeGaugeState(s.fires,low).fire.label,'Braises, air insuffisant');
  const open=structuredClone(engine.scenario);
  for(const opening of open.building.openings)opening.fraction=1;
  open.environment.windMPS=5;
  engine.configure(open);
  const back=engine.step(1200);
  balanced(back);
  assert.equal(back.combustion.fires[fire.id].embers,false);
  assert.ok(back.combustion.fires[fire.id].powerKW>.2*fire.powerKW);
});

test('the extinction limit is saved, checked and absent from older files',()=>{
  const s=demo('winter');
  s.environment.extinctionOxygen=9;
  assert.equal(load(save(s)).environment.extinctionOxygen,9);
  delete s.environment.extinctionOxygen;
  load(save(s));
  s.environment.extinctionOxygen=19;
  assert.throws(()=>load(JSON.stringify(s)),/extinction/);
});

test('the gauge follows the smokiest volume and is never green during a fire',()=>{
  const room=(mg,coPPM=0)=>({concentration:mg/1000,coPPM});
  const state=(rooms,fires={})=>smokeGaugeState(Object.keys(fires).map(id=>({id,active:true,delay:0})),
    {time:60,rooms,co:{},combustion:{fires}});
  close(visibilityMetres(3/(8.7*20)),20);
  assert.equal(visibilityMetres(0),30);
  assert.equal(state({a:room(17),b:room(0)}).green,true);
  assert.equal(state({a:room(18),b:room(0),c:room(0)}).green,false);
  assert.equal(state({a:room(1,20)}).green,false);
  close(state({a:room(5),b:room(400)}).smoke,400);
  const burning={powerKW:100,roomSmokeGPS:1,roomHeatKW:20,embers:false};
  assert.equal(state({a:room(0)},{f:burning}).green,false);
});

test('checkpoints share recorded samples but stay independent from later steps',()=>{
  const s=demo('winter');
  s.detectors=[{id:'detector-1',position:{x:6,y:4,floor:0},heightM:1.2,alarmA1PPM:20,alarmA2PPM:100}];
  const engine=new Engine(s), log={initial:s,actions:[]};
  engine.step(300);
  const point=checkpoint(engine,log), segment=point.state.detectorHistory.sessions[0].segments.at(-1);
  const count=segment.samples.length;
  assert.ok(count>0);
  assert.equal(segment.samples[0],engine.detectorHistory.sessions[0].segments.at(-1).samples[0]);
  engine.step(300);
  assert.equal(segment.samples.length,count);
  const restored=restoreTick(log,[point],600);
  assert.equal(JSON.stringify(restored.snapshot()),JSON.stringify(engine.snapshot()));
  assert.equal(JSON.stringify(restored.detectorHistory.sessions),JSON.stringify(engine.detectorHistory.sessions));
  assert.equal(segment.samples.length,count);
});
test('a vehicle fire in ample air follows its published peak, time and energy',()=>{
  for(const [key,data] of Object.entries(vehicleFires)){
    const s=demo('sealed');
    const room=s.building.rooms[0];
    Object.assign(room,{width:100,depth:100,height:10});
    s.building.rooms=[room];s.building.walls=[];s.building.openings=[];s.fans=[];s.detectors=[];
    s.environment.extinctionOxygen=0;
    s.fires=[createVehicleFire(key,{x:room.x+1,y:room.y+1},room.id,room.floor??0)];
    const engine=new Engine(s);
    let peak=0,peakAt=0,p;
    for(let t=20;t<=7200;t+=20){
      p=engine.step(200);
      const kw=p.combustion.fires['fire-1'].powerKW;
      if(kw>peak){peak=kw;peakAt=t;}
    }
    // The room still loses a little oxygen, which lowers the effective power by a few per cent.
    assert.ok(peak>.9*data.powerKW && peak<=data.powerKW,key+' '+peak);
    assert.ok(Math.abs(peakAt-data.peakSeconds)<=60,key+' '+peakAt);
    const burnt=p.combustion.consumedOxygenKg*13.1;
    assert.ok(burnt>.9*data.fuelMJ && burnt<=data.fuelMJ+1e-6,key+' '+burnt);
    close(p.emittedG,burnt*data.sootGPerMJ,1e-3);
    close(p.co.emittedG,burnt*data.coGPerMJ,1);
  }
});
test('scenario 06 starts either vehicle on a parking bay at R-2, survives import and rejects edited data',()=>{
  const preset=catalogue.find(item=>item.id==='levels');
  for(const key of ['conventional','electric']){
    const s=load(save(preset.create(key)));
    const [fire]=s.fires;
    assert.equal(s.fires.length,1);
    assert.equal(fire.vehicle,key);
    const room=s.building.rooms.find(item=>item.id===fire.roomId);
    assert.equal(room.floor,-2);
    assert.ok(room.bays.some(b=>fire.position.x>b.x&&fire.position.x<b.x+b.width&&fire.position.y>b.y&&fire.position.y<b.y+b.depth));
    const open=s.building.openings.filter(o=>o.kind==='door'&&o.fraction>0).map(o=>o.id);
    assert.equal(open.filter(id=>/fire-door/.test(id)).length,4);
    const engine=new Engine(s);
    const p=engine.step(6000);
    assert.equal(p.combustion.fires['fire-1'].phase,'Croissance');
    balanced(p);
    fire.powerKW=9000;
    assert.throws(()=>load(JSON.stringify(s)),/véhicule/);
  }
});
test('the smoke shafts of scenario 06 open at ground level and draw less than at 3 m',()=>{
  const preset=catalogue.find(item=>item.id==='levels');
  const run=change=>{
    const s=load(save(preset.create('electric')));
    const vents=s.building.openings.filter(o=>o.kind==='roof');
    assert.deepEqual(Array.from(vents,o=>o.outletHeight),[0,0]);
    for(const vent of vents){vent.fraction=1;change(vent);}
    const temperatures=s.building.rooms.map(room=>/park-se|vent/.test(room.id)?60:15);
    const {flows}=solve(s,temperatures);
    return flows.find(f=>f.id==='f0-opening-roof-vent-s2').actualNet;
  };
  const ground=run(()=>{}), high=run(vent=>{delete vent.outletHeight;});
  assert.ok(ground>0 && ground<.9*high,ground+' vs '+high);
});
test('scenario 06 names its basements R-1 and R-2, also in exercises saved as S1 and S2',()=>{
  const fresh=load(save(catalogue.find(item=>item.id==='levels').create('electric')));
  const json=JSON.stringify(fresh);
  assert.ok(!/\bS[12]\b/.test(json));
  assert.match(json,/Conduit d’exutoire R-1/);
  const old=load(json.replace(/R-([12])\b/g,'S$1'));
  assert.equal(JSON.stringify(old),json);
});
test('closing the south fire door of R-1 by hand keeps smoke from the ramp in the south-east wing',()=>{
  const preset=catalogue.find(item=>item.id==='levels');
  for(const key of ['conventional','electric']){
    const s=preset.create(key);
    const wing=s.building.rooms.find(room=>room.id==='f-2-park-ne');
    Object.assign(s.fires[0],{roomId:wing.id,position:{x:wing.bays[0].x+1,y:wing.bays[0].y+1}});
    const engine=new Engine(s);
    engine.step(3000);
    const closed=structuredClone(s);
    closed.building.openings.find(o=>o.id==='f-1-opening-fire-door-south').fraction=0;
    engine.configure(closed);
    const before=engine.snapshot(), after=engine.step(6000);
    // The R-2 shaft crosses R-1 without opening there, so it is left out.
    const rest=p=>Object.entries(p.rooms).filter(([id])=>/^f-1-/.test(id)&&!/park-se|vent-s/.test(id))
      .reduce((sum,[,room])=>sum+room.massG,0);
    assert.ok(after.rooms['f-1-park-se'].massG>10*before.rooms['f-1-park-se'].massG);
    assert.ok(rest(after)<=rest(before)+1e-9);
    balanced(after);
  }
});
test('scenario 06 leaves out four stalls per basement and hides marks that do not match saved walls',()=>{
  const s=load(save(catalogue.find(item=>item.id==='levels').create('empty')));
  for(const floor of [-2,-1]){
    const numbers=s.building.rooms.filter(room=>room.floor===floor).flatMap(room=>Array.from(room.bays??[],bay=>bay.number));
    assert.deepEqual(Array.from({length:89},(_,i)=>i+1).filter(n=>!numbers.includes(n)),[41,51,61,71]);
  }
  for(const floor of [-2,-1,0]){
    assert.ok(matchingPlanMarks(s,floor).length>0);
    const old=structuredClone(s);
    old.building.rooms.find(room=>room.floor===floor&&/vent-s2$/.test(room.id)).outline[0][0]-=.5;
    assert.equal(matchingPlanMarks(old,floor),undefined);
  }
});

test('the standard fire is upholstered furniture outside parkings and the RAMA',()=>{
  let furnished=0;
  for(const preset of catalogue)for(const key in preset.situations){
    const s=load(save(preset.create(key)));
    for(const fire of s.fires){
      const room=s.building.rooms.find(r=>r.id===fire.roomId);
      const expected=!fire.rama && !fire.vehicle && room.role!=='parking';
      assert.equal(fire.fuel,expected?'upholstery':undefined,preset.id+' '+key);
      if(expected){ close(fire.smokeGPS,3.5*fire.powerKW/1000); furnished++; }
    }
  }
  assert.ok(furnished>=5);
});
test('furniture sets soot, CO and extinction, and older fires keep the former law',()=>{
  const s=load(save(catalogue.find(p=>p.id==='apartment').create('apartment-fire')));
  const [fire]=s.fires, old=structuredClone(s);
  delete old.fires[0].fuel; old.fires[0].smokeGPS=.3;
  const first=new Engine(s).step(1).combustion.fires[fire.id];
  close(first.smokeGPS,3.5*first.powerKW/1000,1e-3);
  const co=new Engine(s).step(1).co.emittedG, oldCo=new Engine(load(save(old))).step(1).co.emittedG;
  close(co/oldCo,2/(1000*20/46460),1e-6);
  const level=(scenario,limit)=>{
    const copy=structuredClone(scenario);
    if(limit!==undefined)copy.environment.extinctionOxygen=limit;
    copy.fires[0].fuelMJ=1e5;
    for(const o of copy.building.openings)o.fraction=0;
    const p=new Engine(copy).step(6000); balanced(p);
    return p.rooms[fire.roomId].oxygenVolumePercent;
  };
  const auto=level(s);
  assert.ok(auto>15 && auto<16.6,String(auto));
  assert.ok(level(old)<13);
  // A limit set by the user wins for every fuel.
  assert.ok(level(s,12)<13);
  s.fires[0].fuel='paper';
  assert.throws(()=>load(JSON.stringify(s)),/combustible/);
});

test('a car takes the centre of a free stall, faces the aisle and survives a saved exercise',()=>{
  const expected={'parking-3-false':30,ferrajo:13,moliere:1,levels:100};
  for(const id in expected){
    const preset=catalogue.find(p=>p.id===id), s=preset.create(Object.keys(preset.situations)[0]);
    s.fires=[];
    let count=0;
    for(const room of s.building.rooms.filter(r=>r.role==='parking')){
      const stalls=parkingStalls(s,room);
      for(const stall of stalls){
        assert.ok(Number.isFinite(stall.heading),id);
        const fire=createFire(s,{x:stall.x+.3,y:stall.y-.4},room.id,room.floor);
        setVehicle(s,fire,'conventional');
        fire.position=parkedPosition(s,room,fire.position,fire.id);
        close(fire.position.x,stall.x);close(fire.position.y,stall.y);
        close(carHeading(s,fire),stall.heading);
        // The same stall is not given to a second car.
        s.fires=[fire];
        const beside={x:stall.x+.5,y:stall.y};
        assert.equal(parkedPosition(s,room,beside,'other'),beside);
        count++;
      }
      if(stalls.length){ const reopened=load(save(s)); assert.equal(reopened.fires[0].vehicle,'conventional'); balanced(new Engine(reopened).step(50)); }
      s.fires=[];
    }
    assert.ok(count>=expected[id],id+' '+count);
  }
});
test('choosing a car replaces the former fire and its fixed CO rate',()=>{
  const s=catalogue.find(p=>p.id==='parking-3-false').create('isolated');
  const room=s.building.rooms.find(r=>r.role==='parking');
  const fire=createFire(s,{x:room.x+2,y:room.y+9},room.id,room.floor);
  s.fires=[{...fire,fuel:'upholstery'}];
  s.coModel={sources:[{fireId:fire.id,emissionGPerS:1,reference:'x'}]};
  for(const key of ['electric','conventional']){
    setVehicle(s,s.fires[0],key);
    assert.equal(s.fires[0].powerKW,vehicleFires[key].powerKW);
    assert.equal(s.fires[0].id,fire.id);
    assert.equal(s.fires[0].fuel,undefined);
    assert.equal(s.coModel,undefined);
    load(save(s));
  }
});
