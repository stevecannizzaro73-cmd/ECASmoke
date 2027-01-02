const {chromium}=require('playwright/test');
const assert=require('node:assert/strict');
const {readFileSync}=require("node:fs");
const {mkdirSync}=require('node:fs');
const {catalogue}=require('./situation-file.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const page=await browser.newPage({viewport:{width:1366,height:768}});
    page.on('pageerror',err=>{console.error(err);process.exitCode=1});
    await page.route("https://ecasmoke.test/",route=>route.fulfill({body:readFileSync(process.argv[2]||"dist/ECASMOKE-v1.1.2.html"),contentType:"text/html"}));
    await page.goto("https://ecasmoke.test/");
    const mode=page.getByLabel('Mode de simulation'), scenario=page.getByLabel('Scénario',{exact:true});
    const situation=page.getByLabel('Situation de départ'), clock=page.locator('.time-display span');
    const rail=page.getByLabel('Frise du temps simulé');
    const ready=async()=>{
      await page.waitForFunction(()=>!document.querySelector('.exercise-preparing')&&document.querySelector('.time-display span').textContent==='05:00');
      assert.equal(await page.locator('.play-button').innerText(),'Reprendre');
      assert.equal(await rail.inputValue(),'300');
    };
    const ids=select=>select.locator('option').evaluateAll(list=>list.map(item=>item.value));
    const standard=new Map();
    for(const id of await ids(scenario)){
      await scenario.selectOption(id);
      assert.equal(await situation.count(),0,id);
      assert.match(await page.locator('.exercise-guide strong').first().textContent(),/sans foyer/i);
      standard.set(id,Object.values(catalogue.find(item=>item.id===id).situations).map(item=>item.label));
    }
    await mode.selectOption('exercise');
    assert.equal(await mode.locator("option:checked").innerText(),"Exercices · Flux et fumée");
    await ready();
    let count=0;
    for(const id of await ids(scenario)){
      await scenario.selectOption(id);
      await ready();
      const labels=standard.get(id).slice(1).map((label,i)=>'AB'[i]+label.slice(1));
      assert.deepEqual(await situation.locator('option').allTextContents(),labels);
      assert.equal(await situation.locator('option:checked').innerText(),labels[0]);
      for(const key of await ids(situation)){
        if(key!==await situation.inputValue())await situation.selectOption(key);
        await ready();
        const gauge=page.locator('.plan-smoke-gauge');
        assert.doesNotMatch(await gauge.innerText(),/Aucun foyer/);
        assert.equal(await page.locator('.exercise-guide strong').first().textContent(),await situation.locator('option:checked').innerText());
        console.log(id,key,await gauge.innerText());
        if(id==='housing-true-true'&&!key.endsWith('-start')){
          mkdirSync('docs/captures/v0.32.2',{recursive:true});
          await page.screenshot({path:'docs/captures/v0.32.2/exercice.png'});
          const before=await gauge.innerText();
          await rail.click({position:{x:(await rail.boundingBox()).width/6,y:10}});
          await page.waitForFunction(()=>document.querySelector('.time-display span').textContent.startsWith('02:'));
          await rail.press('Home');
          assert.equal(await clock.innerText(),'00:00');
          await rail.press('End');
          assert.equal(await clock.innerText(),'05:00');
          assert.equal(await gauge.innerText(),before);
          await rail.click({position:{x:(await rail.boundingBox()).width/6,y:10}});
          await page.locator('.play-button').click();
          await page.waitForTimeout(350);
          await page.locator('.play-button').click();
          assert.equal(await rail.getAttribute('max'),'900');
          await rail.press('End');
          assert.ok(+await rail.inputValue()<200);
          await page.locator('.reset-button').click();
          await ready();
        }
        count++;
      }
    }
    assert.equal(count,11);
    for(const value of ['expert','standard']){
      await mode.selectOption(value);
      assert.equal(await clock.innerText(),'00:00');
    }
    for(const id of standard.keys()){
      await scenario.selectOption(id);
      assert.equal(await situation.count(),0,id);
    }
    console.log('OK · 11 situations, retour, reprise et réinitialisation.');
  }finally{await browser.close()}
})();
