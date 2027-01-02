const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

const source = join(__dirname, '../src');
const app = readFileSync(join(source, 'app.js'), 'utf8');
const plans = readFileSync(join(source, 'residential-plans.js'), 'utf8');
const mount = app.lastIndexOf('\n  var Is = Pt(He(), 1);');
const { presets, project, floorOf, furnish, wallRuns, planDimensions, hasPlanDimensions, load } = runInNewContext(
  plans + '\n' + app.slice(0, mount) +
  '\nreturn { presets: Yi, project: J1, floorOf: R, furnish: Z1, wallRuns, planDimensions, hasPlanDimensions, load: Ho }; })();',
);
const housing = () => presets.find(preset => preset.id === 'housing-true-true').create();

test('every wall is covered once by its facade and partition runs', () => {
  for (const preset of presets) {
    const scenario = preset.create();
    for (const floor of new Set(scenario.building.rooms.map(floorOf))) {
      const { rooms, walls } = project(scenario, floor).building;
      for (const wall of walls) {
        const length = Math.hypot(wall.end.x - wall.start.x, wall.end.y - wall.start.y);
        const runs = wallRuns(wall, rooms);
        assert.equal(runs[0].from, 0);
        runs.forEach((run, i) => i && assert.equal(run.from, runs[i - 1].to));
        assert.ok(Math.abs(runs.at(-1).to - length) < 1e-9, preset.id + ' ' + wall.id);
      }
    }
  }
});

test('facades and partitions of the three-storey block are told apart', () => {
  const { rooms, walls } = project(housing(), 1).building;
  const facades = id => [...wallRuns(walls.find(wall => wall.id === id), rooms)].map(run => run.facade);
  for (const id of ['wall-north-1', 'wall-south-1', 'wall-west-1', 'wall-east-1']) assert.deepEqual(facades(id), [true], id);
  for (const id of ['wall-split-a-1', 'wall-stair-front-1']) assert.deepEqual(facades(id), [false], id);
});

test('dimension chains add up to the overall size', () => {
  for (const preset of presets) {
    const scenario = preset.create();
    if (!hasPlanDimensions(scenario)) continue;
    for (const floor of new Set(scenario.building.rooms.map(floorOf))) {
      const { left, right, top, bottom, across, down } = planDimensions(project(scenario, floor).building.rooms);
      assert.deepEqual([across[0], across.at(-1), down[0], down.at(-1)], [left, right, top, bottom]);
      for (const chain of [across, down]) assert.ok(chain.every((value, i) => !i || value > chain[i - 1]));
    }
  }
});

test('scenario 02 has a 4.40 m stairwell with a half-turn stair on each floor', () => {
  const scenario = housing();
  const room = id => scenario.building.rooms.find(item => item.id === id);
  for (const floor of [0, 1]) {
    assert.equal(room('stair-' + floor).depth, 4.4);
    assert.ok(Math.abs(room('landing-' + floor).depth - 3.6) < 1e-9);
    assert.equal(scenario.building.openings.find(port => port.id === 'stair-door-' + floor).center.y, 6.4);
  }
  for (const floor of [0, 1, 2]) {
    const [stair, ...others] = furnish(scenario, room('stair-' + floor));
    assert.equal(others.length, 0);
    assert.equal(stair.kind, 'halfturn');
    assert.equal(stair.up, floor < 2);
  }
});

test('both car parks use the half-turn stair in every stairwell', () => {
  for (const [id, count] of [['parking-3-false', 6], ['levels', 20]]) {
    const scenario = presets.find(preset => preset.id === id).create();
    const stairs = scenario.building.rooms.filter(room => room.role === 'stair');
    assert.equal(stairs.length, count);
    const floors = stairs.map(floorOf), top = Math.max(...floors), bottom = Math.min(...floors);
    for (const room of stairs) {
      const [stair, ...others] = furnish(scenario, room);
      assert.equal(others.length, 0);
      assert.equal(stair.kind, 'halfturn', room.id);
      if (floorOf(room) === bottom) assert.deepEqual([stair.up, stair.down], [true, false], room.id);
      if (floorOf(room) === top) assert.equal(stair.down, true, room.id);
    }
  }
});

test('the ramp of scenario 03 faces the garage door between the light wells and turns by 90 degrees', () => {
  const preset = presets.find(item => item.id === 'parking-3-false');
  for (const situation of Object.keys(preset.situations)) {
    const scenario = preset.create(situation), ports = scenario.building.openings;
    const garage = ports.find(port => port.id === 'entry--1');
    const wells = ports.filter(port => port.kind === 'lightwell').map(port => port.center.x);
    for (const [floor, up, down, count] of [[-1, false, true, 10], [-2, true, true, 10], [-3, true, false, 10]]) {
      const room = scenario.building.rooms.find(item => item.id === 'parking-' + floor);
      const pieces = furnish(scenario, room), ramps = pieces.filter(piece => piece.kind === 'ramp');
      assert.equal(ramps.length, 1);
      const [{ path, ...ramp }] = ramps;
      assert.deepEqual([ramp.up, ramp.down], [up, down]);
      const [[x0, y0], [x1, y1]] = path.middle, [[x2, y2], [x3, y3]] = path.middle.slice(-2);
      assert.ok(Math.abs(x1 - x0) < 1e-9 && y1 < y0, 'starts northwards');
      assert.ok(x3 < x2 && Math.abs(y3 - y2) < 1e-9, 'ends westwards');
      for (const [x] of [path.left[0], path.right[0]]) assert.ok(Math.abs(x - garage.center.x) <= garage.width / 2);
      assert.ok(ramp.x >= Math.min(...wells) && ramp.x + ramp.width <= Math.max(...wells));
      const stalls = pieces.filter(piece => piece.kind === 'stall');
      assert.equal(stalls.length, count);
      // The slab covers the turn: only the straight part is open, and cars park clear of it.
      assert.ok(path.covered && path.fall[path.open] > 0.7 && path.fall[0] === 0 && Math.abs(path.fall.at(-1) - 1) < 1e-9);
      assert.ok(path.fall.every((value, i) => !i || value > path.fall[i - 1]));
      const overlaps = points => stalls.some(stall => points.some(([x, y]) =>
        x > stall.x + 1e-9 && x < stall.x + stall.width - 1e-9 && y > stall.y + 1e-9 && y < stall.y + stall.depth - 1e-9));
      const straight = [...path.left.slice(0, path.open + 1), ...path.middle.slice(0, path.open + 1), ...path.right.slice(0, path.open + 1)];
      assert.ok(!overlaps(straight));
      assert.ok(stalls.every((a, i) => stalls.every((b, j) => i === j || a.y !== b.y || Math.abs(a.x - b.x) >= a.width - 1e-9)));
      if (up) assert.ok(!overlaps([...path.left, ...path.middle, ...path.right]), 'the way out is clear');
    }
    // An exercise saved with v1.1.2 keeps its wider ramp, open from end to end.
    for (const port of ports) if (port.id.startsWith('parking-link-')) port.center = { x: 13.18, y: 5.02 };
    for (const [floor, count] of [[-1, 5], [-2, 9], [-3, 9]]) {
      const pieces = furnish(scenario, scenario.building.rooms.find(item => item.id === 'parking-' + floor));
      const ramp = pieces.find(piece => piece.kind === 'ramp');
      assert.ok(!ramp.path.covered && Math.abs(ramp.width - 8) < 1e-9);
      assert.equal(pieces.filter(piece => piece.kind === 'stall').length, count);
    }
    // A former exercise keeps its straight ramp.
    for (const port of ports) if (port.id.startsWith('parking-link-')) port.center = { x: 8.5, y: 10 };
    const former = furnish(scenario, scenario.building.rooms.find(item => item.id === 'parking--2'));
    assert.equal(former.filter(piece => piece.kind === 'stall').length, 14);
    assert.ok(former.every(piece => piece.kind === 'stall'));
  }
});

test('RAMA stairs stop where they arrive', () => {
  const scenario = presets.find(preset => /rama/i.test(preset.id)).create();
  const stairs = scenario.building.rooms.filter(room => room.role === 'stair')
    .flatMap(room => furnish(scenario, room).map(stair => [floorOf(room), stair.kind, stair.arrival].join(' ')));
  assert.deepEqual([...stairs].sort(), ['0 flight false', '1 flight true', '1 spiral false', '2 spiral true']);
});

test('an exercise saved with the former 3 m stairwell keeps its geometry and symbol', () => {
  const scenario = housing();
  for (const floor of [0, 1]) {
    const find = (list, id) => scenario.building[list].find(item => item.id === id);
    find('rooms', 'stair-' + floor).depth = 3;
    Object.assign(find('rooms', 'landing-' + floor), { y: 5, depth: 5 });
    const wall = find('walls', 'wall-stair-front-' + floor);
    wall.start.y = wall.end.y = find('openings', 'stair-door-' + floor).center.y = 5;
  }
  const loaded = load(JSON.stringify(scenario));
  const stair = loaded.building.rooms.find(item => item.id === 'stair-1');
  assert.equal(stair.depth, 3);
  assert.equal(furnish(loaded, stair)[0].kind, 'stairs');
});

test('scenario 02 keeps the WC clear of the washbasin, in the proportions of scenario 01', () => {
  const scenario = housing();
  const flat = presets.find(preset => preset.id === 'apartment').create();
  const model = furnish(flat, flat.building.rooms.find(room => room.id === 'bath')).find(item => item.kind === 'wc');
  for (const floor of [0, 1, 2]) for (const side of ['west', 'east']) {
    const pieces = furnish(scenario, scenario.building.rooms.find(room => room.id === side + '-' + floor + '-bath'));
    assert.equal(pieces.map(item => item.kind).sort().join(), 'shower,sink,wc');
    const [wc, sink] = ['wc', 'sink'].map(kind => pieces.find(item => item.kind === kind));
    assert.ok(Math.abs(wc.width / wc.depth - model.width / model.depth) < 0.01);
    const gap = Math.hypot(...[['x', 'width'], ['y', 'depth']].map(([at, size]) =>
      Math.max(0, wc[at] - sink[at] - sink[size], sink[at] - wc[at] - wc[size])));
    assert.ok(gap > 0.8, side + floor + ' ' + gap);
  }
});
