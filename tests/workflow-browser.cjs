const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {resolve}=require('node:path');
const {pathToFileURL}=require('node:url');
const {situationFile}=require('./situation-file.cjs');
const url=pathToFileURL(resolve(process.argv[2]||'dist/ECASMOKE-v1.6.0.html')).href;

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  const open=async viewport=>{
    const page=await (await browser.newContext({viewport})).newPage();
    page.on('pageerror',error=>{console.error(error);process.exitCode=1;});
    page.on('dialog',dialog=>dialog.accept());
    await page.goto(url);
    return page;
  };
  const undoRedo=async()=>{
    const page=await open({width:1440,height:900});
    const states=page.locator('.opening-state'), at=i=>states.nth(i).innerText();
    const undo=page.getByRole('button',{name:'Annuler la dernière modification'});
    const redo=page.getByRole('button',{name:'Rétablir la modification'});
    const start=[await at(0),await at(1)];
    assert.ok(await undo.isDisabled());
    await states.nth(0).click(); await states.nth(1).click();
    const changed=[await at(0),await at(1)];
    assert.notDeepEqual(changed,start);
    await undo.click();
    assert.deepEqual([await at(0),await at(1)],[changed[0],start[1]]);
    await page.keyboard.press('Control+z');
    assert.deepEqual([await at(0),await at(1)],start);
    await page.keyboard.press('Control+Shift+z');
    await redo.click();
    assert.deepEqual([await at(0),await at(1)],changed);
    // Undoing an added fire removes the selection with it.
    await page.keyboard.press('f');
    await page.locator('canvas').first().click({position:{x:300,y:300}});
    const equipment=()=>page.locator('.left-panel').innerText();
    assert.match(await equipment(),/1 F/i);
    await page.keyboard.press('Control+z');
    assert.match(await equipment(),/0 F/i);
    // A new scenario starts a new history.
    await states.nth(0).click();
    await page.getByLabel('Scénario',{exact:true}).selectOption('housing-true-true');
    await page.locator('.unsaved-dialog').getByRole('button',{name:'Continuer sans enregistrer'}).click();
    assert.ok(await undo.isDisabled());
  };
  const autosave=async()=>{
    const page=await open({width:1440,height:900});
    const door=()=>page.locator('.opening-state').first().innerText();
    const banner=page.locator('.recovery'), before=await door();
    const stored=()=>page.evaluate(()=>Boolean(localStorage.getItem('ecasmoke-autosave-v1')));
    await page.waitForTimeout(600);
    assert.equal(await banner.count(),0);
    assert.equal(await stored(),false);
    await page.locator('.opening-state').first().click();
    const changed=await door();
    await page.waitForFunction(()=>localStorage.getItem('ecasmoke-autosave-v1'));
    await page.reload();
    assert.equal(await door(),before);
    await page.waitForTimeout(600);
    assert.equal(await stored(),true);
    await banner.getByRole('button',{name:'Reprendre'}).click();
    assert.equal(await door(),changed);
    assert.equal(await banner.count(),0);
    await page.reload();
    await banner.getByRole('button',{name:'Ignorer'}).click();
    await page.waitForFunction(()=>!localStorage.getItem('ecasmoke-autosave-v1'));
    // A damaged copy is ignored.
    await page.evaluate(()=>localStorage.setItem('ecasmoke-autosave-v1','{"savedSettings":"x","scenario":"{}"}'));
    await page.reload();
    assert.equal(await banner.count(),0);
    assert.equal(await door(),before);
  };
  const report=async()=>{
    const page=await open({width:1440,height:900});
    await page.locator('input[type=file]').setInputFiles(situationFile('apartment','apartment-fire'));
    await page.waitForFunction(()=>/1 F/i.test(document.querySelector('.left-panel').innerText));
    await page.getByLabel('Vitesse').selectOption('5');
    assert.deepEqual(await page.getByLabel('Vitesse du temps').locator('option').allTextContents(),['×1','×5','×10']);
    await page.getByRole('button',{name:'Démarrer'}).click();
    await page.waitForTimeout(2500);
    await page.locator('.opening-state').first().click();
    await page.waitForTimeout(500);
    await page.getByRole('button',{name:'Rapport'}).click();
    const dialog=page.locator('.exercise-report'), text=await dialog.innerText();
    for(const part of ['Rapport de débriefing','Appartement','Conditions','Actions','Fumée max.','Évolution','Observations'])
      assert.ok(text.includes(part),part);
    assert.ok(!/undefined|NaN|Infinity/.test(text));
    assert.ok(await dialog.locator('tbody tr').count()>1);
    await dialog.getByRole('textbox',{name:'Observations'}).fill('Porte ouverte trop tard');
    await page.evaluate(()=>{window.print=()=>{window.printed=document.title;};});
    await dialog.getByRole('button',{name:/Imprimer/}).click();
    assert.match(await page.evaluate(()=>window.printed),/Débriefing/);
    await page.emulateMedia({media:'print'});
    assert.equal(await page.locator('.workspace').isVisible(),false);
    assert.equal(await dialog.isVisible(),true);
    await page.emulateMedia({media:'screen'});
    if(process.env.REPORT_CAPTURE)await dialog.locator('article').screenshot({path:process.env.REPORT_CAPTURE});
    await page.keyboard.press('Escape');
    assert.equal(await dialog.count(),0);
    await page.getByRole('button',{name:'Rapport'}).click();
    assert.match(await dialog.getByRole('textbox',{name:'Observations'}).innerText(),/Porte ouverte trop tard/);
  };
  const shared=async()=>{
    const page=await open({width:1440,height:900});
    const mode=page.getByLabel('Mode de simulation'), height=page.locator('input[aria-label="HSP · RDC"]');
    const state=page.locator('.opening-state').first();
    const ready=()=>page.locator('.exercise-preparing').waitFor({state:'detached'});
    const settings=async()=>{if(!await height.isVisible())await page.locator('.thermal-card summary').first().click();};
    await settings();
    const before=Number(await height.inputValue()), door=await state.innerText();
    await height.press('ArrowRight');
    await state.click();
    const changed=await state.innerText();
    assert.notEqual(changed,door);
    await mode.selectOption('exercise');
    await settings();
    assert.equal(Number(await height.inputValue()),before+.01,'the exercise takes the height');
    await ready(); // the height is locked while the first five minutes are computed
    await height.press('ArrowRight');
    await ready();
    const own=await state.innerText();
    await mode.selectOption('standard');
    await settings();
    assert.equal(Number(await height.inputValue()),before+.02,'and gives it back');
    assert.equal(await state.innerText(),changed,'openings stay with their mode');
    await mode.selectOption('exercise');
    assert.equal(await state.innerText(),own);
  };
  const dual=async()=>{
    const page=await open({width:1440,height:900});
    await page.getByTitle('Plan et 3D').click();
    const plan=page.locator('.plan-host'), space=page.locator('.view3d'), bar=page.getByRole('separator',{name:'Largeur du plan'});
    await page.locator('.view3d-canvas').waitFor();
    const a=await plan.boundingBox(), b=await space.boundingBox();
    assert.ok(Math.abs(a.width-b.width)<2 && a.x+a.width<=b.x && a.height>300);
    await bar.press('ArrowRight');
    assert.ok((await plan.boundingBox()).width>a.width);
    const state=page.locator('.opening-state').first(), before=await state.innerText();
    await state.click();
    assert.notEqual(await state.innerText(),before);
    await page.getByTitle('Plan 2D').click();
    assert.equal(await space.count(),0);
  };
  const small=async()=>{
    for(const [width,height] of [[360,740],[390,844],[768,1024],[844,390],[1024,768]]){
      const page=await open({width,height});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      const start=page.getByRole('button',{name:'Démarrer'});
      await start.scrollIntoViewIfNeeded();
      const box=await start.boundingBox();
      assert.ok(box.x>=0 && box.x+box.width<=width && box.y+box.height<=height+1, // scrolling stops on whole pixels
        `${width}×${height}`);
      await start.click();
      const door=page.locator('.opening-state').first(), before=await door.innerText();
      await door.click();
      assert.notEqual(await door.innerText(),before);
    }
  };
  try{
    await Promise.all([undoRedo(),autosave(),report(),shared(),dual(),small()]);
    console.log('OK · Annulation, reprise après fermeture, rapport, bâtiment commun aux modes, plan et 3D ensemble, petits écrans.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
