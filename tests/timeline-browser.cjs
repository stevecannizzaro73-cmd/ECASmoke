const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {resolve}=require('node:path');
const {pathToFileURL}=require('node:url');
const {situationFile}=require('./situation-file.cjs');
const url=pathToFileURL(resolve(process.argv[2]||'dist/ECASMOKE-v1.5.1.html')).href;

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const page=await browser.newPage({viewport:{width:1366,height:768}});
    page.on('pageerror',error=>{console.error(error);process.exitCode=1;});
    page.on('dialog',dialog=>dialog.accept());
    await page.goto(url);
    const rail=page.getByLabel('Frise du temps simulé'), clock=page.locator('.time-display span');
    const play=page.locator('.play-button'), gauge=page.locator('.plan-smoke-gauge');
    const mode=page.getByLabel('Mode de simulation');
    const seconds=async()=>{const [m,s]=(await clock.innerText()).split(':');return 60*m+ +s;};
    const near=async(expected,margin=5)=>assert.ok(Math.abs(await seconds()-expected)<=margin,`${await seconds()} / ${expected}`);
    const idle=()=>page.waitForFunction(()=>!document.querySelector('.exercise-preparing'),null,{timeout:120000});
    const at=async time=>{
      const box=await rail.boundingBox(), max=+await rail.getAttribute('max');
      return [box.x+9+(box.width-18)*time/max,box.y+box.height/2];
    };
    // Press on the cursor itself, then move it.
    const grab=async()=>{await page.mouse.move(...await at(+await rail.inputValue()));await page.mouse.down();};
    const drag=async time=>{await grab();await page.mouse.move(...await at(time),{steps:6});await page.mouse.up();await idle();};

    for(const [value,scenario] of [['standard','apartment'],['expert'],['exercise']]){
      await mode.selectOption(value);
      await idle();
      if(scenario){
        await page.locator('input[type=file]').setInputFiles(situationFile(scenario,'apartment-fire'));
        await page.waitForFunction(()=>/1 F/i.test(document.querySelector('.left-panel').innerText));
      }
      const start=await seconds();
      assert.equal(start,value==='exercise'?300:0);
      assert.ok(await rail.isEnabled());
      // Forward, including before the first start.
      await drag(start+120);
      await near(start+120);
      assert.match(await play.innerText(),/Reprendre/);
      const end=await seconds(), reading=await gauge.innerText();
      // The plan follows the cursor before it is released.
      await grab();
      await page.mouse.move(...await at(60),{steps:6});
      await page.waitForFunction(()=>/^0(0:5|1:0)/.test(document.querySelector('.time-display span').textContent));
      await page.mouse.move(...await at(30),{steps:3});
      await page.mouse.up();
      await near(30);
      // Back to the last instant, which keeps its values.
      await drag(end);
      assert.equal(await seconds(),end);
      assert.equal(await gauge.innerText(),reading);
      // From the past, past the last instant.
      await drag(30);
      await drag(end+60);
      await near(end+60);
    }

    // The keyboard keeps the focus from one step to the next.
    await mode.selectOption('standard');
    await idle();
    await rail.press('Home');
    assert.equal(await seconds(),0);
    for(let i=0;i<3;i++){await page.keyboard.press('PageUp');await idle();}
    assert.equal(await rail.evaluate(input=>document.activeElement===input),true);
    await near(270);
    const last=await page.evaluate(()=>document.querySelector('.time-rail input').value);
    await page.keyboard.press('Home');
    await page.keyboard.press('End');
    assert.equal(await rail.inputValue(),last);

    // Dragging pauses a running simulation.
    await play.click();
    await page.waitForTimeout(300);
    await drag(60);
    assert.match(await play.innerText(),/Reprendre/);
    await near(60);

    // The same instant gives the same result whether it is played or reached with the cursor.
    await page.locator('.reset-button').click();
    await drag(200);
    const direct=[await rail.inputValue(),await gauge.innerText()];
    await page.locator('.reset-button').click();
    await drag(90);
    await rail.evaluate((input,value)=>{
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,value);
      input.dispatchEvent(new Event('input',{bubbles:true}));
    },direct[0]);
    await rail.dispatchEvent('pointerup');
    await idle();
    assert.deepEqual([await rail.inputValue(),await gauge.innerText()],direct);

    // The curves of the chronology move their own cursor without changing the simulation.
    const before=await clock.innerText();
    await page.getByText('Chronologie des mesures').click();
    const curve=page.locator('.exercise-timeline-measure svg').first(), read=page.locator('.exercise-timeline-cursor strong');
    await curve.scrollIntoViewIfNeeded();
    const box=await curve.boundingBox();
    await page.mouse.move(box.x+box.width*.9,box.y+10);
    await page.mouse.down();
    const first=await read.innerText();
    await page.mouse.move(box.x+box.width*.3,box.y+10,{steps:4});
    await page.mouse.up();
    assert.ok(await read.innerText()<first);
    assert.equal(await clock.innerText(),before);

    // A long computation can be stopped.
    await page.locator('input[type=file]').setInputFiles(situationFile('levels','conventional'));
    await page.waitForFunction(()=>/R-2/.test(document.querySelector('.left-panel').innerText));
    await idle();
    await grab();
    await page.mouse.move(...await at(840),{steps:4});
    assert.match(await page.locator('.time-rail output').innerText(),/à calculer/);
    if(process.env.TIMELINE_CAPTURE)await page.screenshot({path:process.env.TIMELINE_CAPTURE});
    await page.mouse.up();
    await page.getByRole('button',{name:'Arrêter ici'}).click();
    await idle();
    assert.ok(await seconds()<840);
    assert.ok(await seconds()>0);

    // Touch
    const phone=await (await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})).newPage();
    await phone.goto(url);
    const input=phone.getByLabel('Frise du temps simulé');
    await input.scrollIntoViewIfNeeded();
    const area=await input.boundingBox(), y=area.y+area.height/2;
    const cdp=await phone.context().newCDPSession(phone);
    const touch=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{x,y}]});
    await touch('touchStart',area.x+9);
    for(let i=1;i<=5;i++)await touch('touchMove',area.x+9+i*area.width/10);
    await touch('touchEnd');
    await phone.waitForFunction(()=>!document.querySelector('.exercise-preparing')&&+document.querySelector('.time-rail input').value>300);
    console.log('OK · Curseur de la frise dans les trois modes, souris, clavier et toucher.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
