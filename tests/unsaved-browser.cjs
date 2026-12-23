const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {resolve}=require('node:path');
const {pathToFileURL}=require('node:url');
const file=resolve(process.argv[2]||'dist/ECASMOKE-v0.33.1.html');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const page=await browser.newPage({viewport:{width:1440,height:900}});
    page.on('pageerror',error=>{console.error(error);process.exitCode=1;});
    let leaving=0;
    page.on('dialog',dialog=>{leaving+=dialog.type()==='beforeunload';return dialog.accept();});
    await page.goto(pathToFileURL(file).href);
    const mode=page.getByLabel('Mode de simulation'), scenario=page.getByLabel('Scénario',{exact:true});
    const situation=page.getByLabel('Situation de départ'), dialog=page.locator('.unsaved-dialog');
    const button=name=>dialog.getByRole('button',{name,exact:true});
    const toggleDoor=()=>page.locator('.opening-state').first().click();
    const door=()=>page.locator('.opening-state').first().innerText();

    // Nothing changed: no question.
    await situation.selectOption('apartment-fire');
    assert.equal(await dialog.count(),0);
    // A change undone by hand is not a change.
    const before=await door();
    await toggleDoor(); await toggleDoor();
    await situation.selectOption('apartment-start');
    assert.equal(await dialog.count(),0);

    // Cancel keeps the exercise, by button and by Escape.
    await toggleDoor();
    const changed=await door();
    for(const cancel of [()=>button('Annuler').click(),()=>page.keyboard.press('Escape')]){
      await scenario.selectOption('parking-1-false');
      await dialog.waitFor();
      await cancel();
      await dialog.waitFor({state:'detached'});
      assert.equal(await scenario.inputValue(),'apartment');
      assert.equal(await door(),changed);
    }

    // Unsaved settings survive a mode change and are still protected afterwards.
    await mode.selectOption('expert');
    assert.equal(await dialog.count(),0);
    await mode.selectOption('standard');
    assert.equal(await door(),changed);
    await situation.selectOption('apartment-fire');
    await button('Continuer sans enregistrer').click();
    assert.equal(await situation.inputValue(),'apartment-fire');
    assert.equal(await door(),before);

    // Save, then open the requested scenario.
    await toggleDoor();
    await scenario.selectOption('parking-1-false');
    const [download]=await Promise.all([page.waitForEvent('download'),button('Enregistrer et continuer').click()]);
    assert.match(download.suggestedFilename(),/scenario\.json$/);
    assert.equal(await scenario.inputValue(),'parking-1-false');

    // Loading a file asks too. Saving clears the warning.
    const saved=await download.path();
    await toggleDoor();
    await page.locator('input[type=file]').setInputFiles(saved);
    await button('Continuer sans enregistrer').click();
    assert.equal(await scenario.inputValue(),'apartment');
    assert.equal(leaving,0);
    await toggleDoor();
    await page.reload();
    assert.equal(leaving,1);
    await toggleDoor();
    await Promise.all([page.waitForEvent('download'),page.locator('.save-button').click()]);
    await page.reload();
    assert.equal(leaving,1);
    console.log('OK · Réglages non enregistrés : annulation, abandon, enregistrement, chargement et fermeture.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
