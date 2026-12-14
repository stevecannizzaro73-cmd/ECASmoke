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
const { plume, outgoing } = runInNewContext(
  plans + '\n' + app.slice(0, mount) +
  '\nreturn { plume: exteriorSmokePlume, outgoing: outgoingSmoke }; })();',
);

const window = {
  kind: 'window', a: 'room', b: null,
  center: { x: 4, y: 0 }, normal: { x: 0, y: -1 }, width: 1.2, fraction: 1,
};
const calm = { windAngle: 0, windMPS: 0 };
const readings = { room: { concentration: 0.15 } };
const outward = { ab: 0.5, ba: 0 };

test('a plume needs actual outgoing smoke, including counterflow at a net inlet', () => {
  assert.equal(plume(window, { ab: 0, ba: 2 }, readings, calm), undefined);
  assert.equal(plume(window, outward, { room: { concentration: 0 } }, calm), undefined);
  assert.equal(plume({ ...window, b: 'hall' }, outward, readings, calm), undefined);
  const counterflow = { ab: 0.5, ba: 2 };
  assert.equal(outgoing(window, counterflow, readings).outflow, 0.5);
  assert.ok(plume(window, counterflow, readings, calm).puffs.length);
  const reversedOpening = { ...window, a: null, b: 'room', normal: { x: 0, y: 1 } };
  assert.equal(plume(reversedOpening, { ab: 2, ba: 0.5 }, readings, calm).puffs.at(-1).y,
    plume(window, counterflow, readings, calm).puffs.at(-1).y);
});

test('visible smoke gets more opaque with concentration and bends downwind after leaving the opening', () => {
  const dense = plume(window, outward, readings, calm);
  const light = plume(window, outward, { room: { concentration: 0.025 } }, calm);
  assert.equal(dense.puffs[0].x, window.center.x);
  assert.equal(dense.puffs[0].y, window.center.y);
  assert.ok(dense.puffs[0].opacity > light.puffs[0].opacity);
  assert.ok(dense.puffs[0].opacity > dense.puffs.at(-1).opacity);
  assert.equal(dense.puffs.at(-1).x, window.center.x);
  assert.ok(dense.puffs.at(-1).y < window.center.y);
  const breeze = plume(window, outward, readings, { windAngle: 0, windMPS: 2 });
  const strong = plume(window, outward, readings, { windAngle: 0, windMPS: 8 });
  const fromEast = plume(window, outward, readings, { windAngle: 180, windMPS: 8 });
  assert.ok(strong.puffs.at(-1).x > breeze.puffs.at(-1).x);
  assert.ok(fromEast.puffs.at(-1).x < window.center.x);
  assert.ok(strong.puffs[1].y < window.center.y);
  assert.ok(strong.puffs[1].x - window.center.x < window.center.y - strong.puffs[1].y);
  assert.equal(strong.puffs[0].opacity, dense.puffs[0].opacity);
});

test('the upward plume stays over the vent in calm air and follows the wind in plan view', () => {
  const roof = { ...window, kind: 'roof' };
  const vertical = plume(roof, outward, readings, calm);
  assert.equal(vertical.rises, true);
  assert.equal(vertical.puffs.length, 1);
  assert.equal(vertical.puffs[0].x, roof.center.x);
  assert.equal(vertical.puffs[0].y, roof.center.y);
  const wind = plume(roof, outward, readings, { windAngle: 90, windMPS: 5 });
  assert.equal(wind.puffs[0].x, roof.center.x);
  assert.equal(wind.puffs[0].opacity, vertical.puffs[0].opacity);
  assert.ok(wind.puffs.at(-1).y > roof.center.y);
  const lightwell = { ...window, kind: 'lightwell', wallId: 'wall-north' };
  assert.equal(plume(lightwell, outward, readings, calm).puffs[0].y, -0.5);
});
