// A fire placed in a parking is a car: placement, inspector, limits of the parking and 3D view.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright/test');
const file = process.argv[2] || 'dist/ECASMOKE-v1.5.0.html';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1680, height: 1000 } });
    const errors = [], url = 'https://ecasmoke.test/';
    page.on('pageerror', error => errors.push(error.message));
    await page.route(url, route => route.fulfill({ body: readFileSync(file), contentType: 'text/html' }));
    await page.addInitScript(() => new MutationObserver(() =>
      [...document.querySelectorAll('.unsaved-dialog button')].find(button => button.textContent === 'Continuer sans enregistrer')?.click()
    ).observe(document, { childList: true, subtree: true }));
    await page.goto(url);
    page.setDefaultTimeout(8000);
    const save = async () => {
      const pending = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
      return JSON.parse(readFileSync(await (await pending).path()));
    };
    const type = name => page.getByRole('button', { name, exact: true });
    for (const mode of ['Standard', 'Exercices']) {
      const modes = page.getByLabel('Mode de simulation');
      await modes.selectOption(await modes.evaluate((node, name) => [...node.options].find(o => o.textContent.startsWith(name)).value, mode));
      await page.getByLabel('Scénario', { exact: true }).selectOption('parking-3-false');
      await page.getByLabel('Niveau affiché').first().selectOption('-3');
      await page.waitForTimeout(300);
      const before = (await save()).fires.length;
      await page.keyboard.press('f');
      await page.mouse.click(600, 640); // stall P5
      await page.waitForTimeout(200);
      let fires = (await save()).fires, car = fires.at(-1);
      assert.equal(fires.length, before + 1);
      assert.equal(car.vehicle, 'conventional');
      assert.deepEqual(car.position, { x: 8, y: 15.5 });
      assert.equal(await type('Conventionnelle').getAttribute('aria-pressed'), 'true');
      await type('Électrique').click();
      car = (await save()).fires.at(-1);
      assert.equal(car.vehicle, 'electric');
      assert.equal(car.powerKW, 5670);
      assert.match(await page.locator('.right-panel h2').innerText(), /électrique/);
      // The bonnet belongs to the car. Dragged towards the staircase, the car stays in the parking.
      await page.keyboard.press('s');
      await page.mouse.move(616, 620);
      await page.mouse.down();
      await page.mouse.move(500, 540, { steps: 4 });
      await page.mouse.move(400, 540, { steps: 4 });
      await page.mouse.up();
      car = (await save()).fires.at(-1);
      assert.match(car.roomId, /^parking/);
      assert.ok(car.position.x > 4 && car.position.x < 8, JSON.stringify(car.position));
      await type('Vue 3D').click();
      await page.locator('.view3d-canvas').waitFor();
      await page.waitForTimeout(400);
      await type('Plan 2D').click();
    }
    assert.deepEqual(errors, []);
    console.log('Voitures du parking : placement, choix, limites et 3D vérifiés en Standard et en Exercices.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
