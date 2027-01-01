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
const { presets, sectionLayout, sectionGeometry } = runInNewContext(
  plans + '\n' + app.slice(0, mount) +
  '\nreturn { presets: Yi, sectionLayout: buildingSectionLayout, sectionGeometry }; })();',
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
        if (preset.id === 'parking-3-false') {
          assert.deepEqual(Array.from(columns, column => column.volumes[0]?.name).filter(Boolean),
            ['Cage A', 'Parking', 'Cage B', ...level === -1 ? ['Local borgne'] : []]);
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
  assert.equal(checked, 27);
});

test('door and window projections follow the plan axis in every visible room, independent of file order', () => {
  const cuts = [{orientation:'auto',position:.5}];
  for(const orientation of ['long','cross']) {
    for(let i=0;i<=20;i++)cuts.push({orientation,position:i/20});
  }
  let projections=0;
  for(const preset of presets)for(const key in preset.situations) {
    const scenario=preset.create(key);
    const reversed={...scenario,building:{...scenario.building,openings:[...scenario.building.openings].reverse()}};
    for(const view of cuts) {
      projections++;
      const {boxes,byRoom}=sectionGeometry(scenario,view);
      const axis=view.orientation==='cross'?'y':'x';
      const alternate=sectionGeometry(reversed,view);
      const other=new Map(alternate.boxes.flatMap(b=>b.fixtures.map(f=>[f.port.id,f.cx])));
      const seen=new Set(),targets=[];
      for (const box of boxes) {
        const row=box.fixtures.filter(f=>!f.overhead).sort((a,b)=>a.cx-b.cx);
        for(const [i,f] of row.entries()) {
          const {port,cx,cy,side,size,length}=f;
          const where=[key,view.orientation,view.position,port.id].join(' ');
          assert.ok(!seen.has(port.id),where);
          seen.add(port.id);
          assert.ok(box.group.some(r=>r.id===port.a||r.id===port.b),where);
          assert.ok(cx>=box.x-1e-6 && cx<=box.x+box.w+1e-6,where);
          if(i)assert.ok(row[i-1].port.center[axis]<=port.center[axis]+1e-6,where);
          assert.ok(Math.abs(cx-other.get(port.id))<1e-6,where);
          const half=side?9:size*.65;
          const area={x:cx-half,right:cx+half,top:side?cy-length/2:cy-24,bottom:side?cy+length/2:cy+4};
          assert.ok(!targets.some(t=>t.x<area.right && t.right>area.x && t.top<area.bottom && t.bottom>area.top),where);
          targets.push(area);
        }
      }
      for(const port of scenario.building.openings.filter(p=>p.kind==='door'||p.kind==='window')) {
        assert.equal(seen.has(port.id),byRoom.get(port.a)!==byRoom.get(port.b),key+' '+port.id);
      }
    }
  }
  assert.equal(projections,27*43);
});

test('automatic view preserves the two sides of each dwelling and the three office window directions',()=>{
  for (const number of [1,2,3,4,5,8,9]) {
    const preset=presets[number-1];
    const scenario=preset.create(Object.keys(preset.situations)[0]);
    const {boxes}=sectionGeometry(scenario,{orientation:'auto',position:.5});
    const x=new Map(boxes.flatMap(b=>b.fixtures.map(f=>[f.port.id,f.cx])));
    const ordered=(...ids)=>ids.slice(1).forEach((id,i)=>assert.ok(x.get(ids[i])<x.get(id),ids.join(' ')));
    if(number===1)ordered('w-kitchen','w-living','w-bedroom2','w-bedroom','w-bath');
    if(number>=2 && number<=5)for(const level of [0,1,2])
      ordered(...['window-living-west','window-kitchen-west','window-a','window-b','window-kitchen-east','window-living-east']
        .map(id=>id+'-'+level));
    if(number===8)for(const building of ['A','B'])
      ordered(...['left-day-west','left-day-north','right-day-north','right-day-east'].map(id=>'f0-'+building+'-opening-'+id));
    if(number===9) {
      ordered('f0-opening-office-south-west','f0-opening-office-south-east');
      ordered('f0-opening-office-ne-north','f0-opening-office-ne-diagonal','f0-opening-office-ne-east');
    }
  }
});
