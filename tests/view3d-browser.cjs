// 3D view: every scenario, offline, without touching the exercise or its results.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright/test');
const file = process.argv[2] || 'dist/ECASMOKE-v1.1.4.html';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1400, height: 900 } });
    const errors = [], requests = [], url = 'https://ecasmoke.test/';
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => message.type() === 'error' && errors.push(message.text()));
    page.on('request', request => { if (/^https?:/.test(request.url())) requests.push(request.url()); });
    await page.route(url, route => route.fulfill({ body: readFileSync(file), contentType: 'text/html' }));
    await page.addInitScript(() => new MutationObserver(() =>
      [...document.querySelectorAll('.unsaved-dialog button')].find(button => button.textContent === 'Continuer sans enregistrer')?.click()
    ).observe(document, { childList: true, subtree: true }));
    await page.goto(url);
    page.setDefaultTimeout(20000);
    const canvas = page.locator('.view3d-canvas'), label = page.locator('.view3d-label');
    const button = name => page.getByRole('button', { name, exact: true });
    const scenario = page.getByLabel('Scénario', { exact: true });
    const show = async () => {
      if (!await canvas.count()) await button('Vue 3D').click();
      await canvas.waitFor();
      await page.waitForTimeout(500);
    };
    // Distinct colours tell a drawn building from an empty background.
    const colours = async () => {
      const shot = (await canvas.screenshot()).toString('base64');
      return page.evaluate(async data => {
        const image = new Image(); image.src = 'data:image/png;base64,' + data; await image.decode();
        const c = document.createElement('canvas'); c.width = image.width; c.height = image.height;
        const g = c.getContext('2d'); g.drawImage(image, 0, 0);
        const pixels = g.getImageData(0, 0, c.width, c.height).data, seen = new Set();
        for (let i = 0; i < pixels.length; i += 4 * 37) seen.add((pixels[i] >> 4) + ',' + (pixels[i + 1] >> 4) + ',' + (pixels[i + 2] >> 4));
        return seen.size;
      }, shot);
    };
    const save = async () => {
      const pending = page.waitForEvent('download');
      await button('Enregistrer').click();
      return JSON.parse(readFileSync(await (await pending).path()));
    };
    let views = 0;
    for (const mode of ['Standard', 'Expert']) {
      const modes = page.getByLabel('Mode de simulation');
      await modes.selectOption(await modes.evaluate((node, name) => [...node.options].find(o => o.textContent.startsWith(name)).value, mode));
      await page.waitForTimeout(300);
      for (const id of await scenario.evaluate(node => [...node.options].map(option => option.value))) {
        await scenario.selectOption(id);
        await page.waitForTimeout(200);
        await show();
        const floors = page.getByLabel('Niveau affiché').first();
        for (const floor of await floors.evaluate(node => node.options ? [...node.options].map(option => option.value) : [])) {
          await floors.selectOption(floor);
          await page.waitForTimeout(250);
          assert.ok(await colours() > 15, id + ' ' + floor);
          views++;
        }
        if (await button('Immeuble').count()) {
          await button('Immeuble').click();
          await page.waitForTimeout(400);
          assert.ok(await colours() > 15, id + ' immeuble');
          await button('Niveau').click();
          views++;
        }
      }
    }
    assert.ok(views > 25, String(views));

    const modes = page.getByLabel('Mode de simulation');
    await modes.selectOption(await modes.evaluate(node => [...node.options].find(o => o.textContent.startsWith('Standard')).value));
    await scenario.selectOption('apartment');
    await show();
    await button('Dessus').click();
    await page.waitForTimeout(300);
    // A click on a room captions it. A click on an opening works it, as on the plan.
    const box = await canvas.boundingBox(), middle = { x: box.width / 2, y: box.height / 2 }, names = new Set(), before = await save();
    let toggled = 0, last = before;
    for (let dx = -240; dx <= 240; dx += 80) for (let dy = -120; dy <= 120; dy += 60) {
      await canvas.click({ position: { x: middle.x + dx, y: middle.y + dy } });
      await page.waitForTimeout(40);
      const now = await save();
      const changed = now.building.openings.filter((port, i) => port.fraction !== last.building.openings[i].fraction);
      assert.ok(changed.length <= 1);
      toggled += changed.length; last = now;
      if (await label.isVisible()) {
        assert.match(await label.locator('i').innerText(), /m²$/);
        names.add(await label.locator('b').innerText());
      }
      assert.ok(await page.locator('.view3d-label:visible').count() <= 1);
    }
    assert.ok(names.size >= 3, [...names].join());
    assert.ok(toggled >= 1, 'aucun ouvrant manœuvré');
    assert.equal(last.view.mode, '3d');

    // Equipment is placed and dragged with the rules of the plan.
    await page.keyboard.press('f');
    await canvas.click({ position: { x: middle.x - 150, y: middle.y + 60 } });
    const placed = await save();
    assert.equal(placed.fires.length, before.fires.length + 1);
    await page.keyboard.press('s');
    const from = { x: box.x + middle.x - 150, y: box.y + middle.y + 60 };
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(from.x + 50, from.y, { steps: 5 });
    await page.mouse.up();
    const moved = await save();
    assert.notDeepEqual(moved.fires.at(-1).position, placed.fires.at(-1).position);
    // Dragging the background turns the model and leaves the exercise alone.
    await page.mouse.move(box.x + 30, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 160, box.y + box.height / 2 - 40, { steps: 5 });
    await page.mouse.up();
    assert.deepEqual((await save()).building, moved.building);

    // No invented height is displayed.
    assert.match(await page.locator('.view3d-caption').innerText(), /hauteur non calculée/);
    // In the whole building, a click opens the storey under the pointer without working anything.
    await scenario.selectOption('housing-true-true');
    await show();
    const floorPicker = page.getByLabel('Niveau affiché').first(), opened = new Set(), still = await save();
    const fractions = exercise => exercise.building.openings.map(port => port.fraction);
    for (const dy of [-210, -120, -40, 40, 120, 190]) {
      await button('Immeuble').click();
      await page.waitForTimeout(400);
      const spot = { x: middle.x, y: middle.y + dy };
      await canvas.hover({ position: spot });
      await page.waitForTimeout(60);
      const hint = await page.locator('.view3d-caption').innerText();
      await canvas.click({ position: spot });
      await page.waitForTimeout(300);
      if (!hint.startsWith('Ouvrir l’étage')) continue;
      assert.equal(await button('Niveau').getAttribute('aria-pressed'), 'true');
      const name = await floorPicker.evaluate(node => node.selectedOptions[0].textContent);
      assert.ok(hint.endsWith(name), hint + ' / ' + name);
      opened.add(name);
    }
    assert.equal(opened.size, 3, [...opened].join());
    assert.deepEqual(fractions(await save()), fractions(still));
    // Repeated changes of mode release the graphics context.
    for (let i = 0; i < 20; i++) { await button('Plan 2D').click(); await button('Vue 3D').click(); }
    await page.waitForTimeout(400);
    assert.equal(await canvas.count(), 1);
    assert.ok(await colours() > 15);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(400);
    assert.ok((await canvas.boundingBox()).width <= 390);
    // The largest building stays whole on a phone: nothing is drawn along the edges, nor under the buttons.
    await page.getByLabel('Mode de simulation').selectOption('standard');
    await page.waitForTimeout(300);
    await scenario.selectOption({ index: 5 });
    await show();
    for (const name of ['Dessus', 'Trois quarts']) {
      await button(name).click();
      await page.waitForTimeout(500);
      await page.addStyleTag({ content: '.view3d-tools,.view3d-caption,.view3d-labels,.plan-top-overlays{opacity:0!important}' });
      const box = await canvas.boundingBox(), tools = await page.locator('.view3d-caption').boundingBox();
      const shot = (await canvas.screenshot()).toString('base64');
      const drawn = await page.evaluate(async ([data, low]) => {
        const image = new Image(); image.src = 'data:image/png;base64,' + data; await image.decode();
        const c = document.createElement('canvas'); c.width = image.width; c.height = image.height;
        const g = c.getContext('2d'); g.drawImage(image, 0, 0);
        const { data: pixels } = g.getImageData(0, 0, c.width, c.height);
        const dark = { inside: 0, edge: 0, covered: 0 };
        for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
          if (pixels[4 * (y * c.width + x)] > 190) continue;
          dark[x < 4 || x >= c.width - 4 ? 'edge' : y > low ? 'covered' : 'inside']++;
        }
        return dark;
      }, [shot, tools.y - box.y + 4]);
      assert.ok(drawn.inside > 500, name + ' ' + JSON.stringify(drawn));
      assert.equal(drawn.edge + drawn.covered, 0, name + ' ' + JSON.stringify(drawn));
    }
    assert.deepEqual(requests, [url]);
    assert.deepEqual(errors, []);
    console.log('OK · Vue 3D hors ligne, ' + views + ' vues, sélection, ouvrants, foyer et changement de mode.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
