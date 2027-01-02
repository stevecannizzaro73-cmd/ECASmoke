// Run separately with Playwright after scripts/build.py. No browser dependency in the shipped HTML.
const assert=require('node:assert/strict');
const {readFileSync,mkdirSync}=require('node:fs');
const {chromium}=require('playwright/test');
const file=process.argv[2] || 'dist/ECASMOKE-v1.2.0.html';
const {catalogue,situationFile}=require('./situation-file.cjs');
const captures='docs/captures/v0.32.2';
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
  try {
    const p=await browser.newPage({offline:true,viewport:{width:1680,height:1000}});
    const errors=[],requests=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.on('request',req=>requests.push(req.url()));
    p.setDefaultTimeout(4500);
    // Serve the bytes directly inside the browser context. There is no HTTP server.
    const url='https://ecasmoke.test/';
    await p.route(url,route=>route.fulfill({body:readFileSync(file),contentType:'text/html'}));
    // This suite changes exercises on purpose. unsaved-browser.cjs covers the warning itself.
    await p.addInitScript(()=>new MutationObserver(()=>
      Array.from(document.querySelectorAll('.unsaved-dialog button'))
        .find(button=>button.textContent==='Continuer sans enregistrer')?.click()
    ).observe(document,{childList:true,subtree:true}));
    await p.goto(url);
    const node=css=>p.locator(css);
    // Standard mode has no situation menu: a situation with a fire is opened from a file.
    const openSituation=async(id,key)=>{
      await node('input[type=file]').setInputFiles(situationFile(id,key));
      await p.waitForTimeout(250);
    };
    const byTitle=title=>node('[title="'+title+'"]');
    const mode=async title=>{
      await byTitle(title).click();
      await p.waitForTimeout(180);
      assert.equal(await byTitle(title).getAttribute('aria-pressed'),'true');
    };
    mkdirSync(captures,{recursive:true});
    const capture=async name=>{
      await p.mouse.move(1,1);
      await p.waitForTimeout(200);
      await p.screenshot({path:captures+'/'+name+'.png'});
    };
    // Use the actual coordinates, then inspect the independently exported exercise.
    // Several windows have exactly the same name in the residences.
    const saveOpenings=async()=>{
      const pending=p.waitForEvent('download');
      await p.getByRole('button',{name:'Enregistrer',exact:true}).click();
      const exercise=JSON.parse(readFileSync(await (await pending).path()));
      return new Map(exercise.building.openings.map(o=>[o.id,o.fraction]));
    };
    // The list names the command by what it will do.
    const toggle=name=>p.getByLabel(new RegExp('^(Ouvrir|Fermer) : '+name+'$')).click();
    const noSection=async()=>{
      for(const title of ['Coupe verticale','Double vue'])assert.equal(await byTitle(title).count(),0);
      assert.equal(await node('.vertical-cut,.view-divider,.cut-line').count(),0);
    };
    const scenario=p.getByLabel('Scénario',{exact:true});
    const plan=node('.plan-host canvas');
    await scenario.focus();
    const activeTool=async key=>assert.equal(await node('.tool-button[aria-pressed=true] kbd').innerText(),key);
    await p.keyboard.press('v');
    await activeTool('V');
    const panel=await plan.boundingBox();
    const position={x:panel.width/2,y:panel.height/2};
    await plan.click({position});
    const fanSwitch=p.getByRole('switch',{name:'Activer le ventilateur',exact:true});
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'false');
    await fanSwitch.click();
    await p.keyboard.press('Shift+S');
    await activeTool('S');
    await plan.click({position:{x:panel.width*.40,y:position.y}});
    await p.keyboard.press('f');
    await activeTool('F');
    await plan.hover({position});
    await p.keyboard.press('s');
    await activeTool('S');
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'true');
    for(const key of ['a','t','m','v','s']){
      await p.keyboard.press(key);
      await activeTool(key.toUpperCase());
      await p.keyboard.press('Shift+'+key.toUpperCase());
      await activeTool(key.toUpperCase());
    }
    await p.keyboard.press('Control+f');
    await activeTool('S');
    await noSection();
    await scenario.selectOption('ferrajo');
    assert.equal(await p.getByLabel('Situation de départ').count(),0);
    for (const [key,door,room] of [
      ['laundry','f-1-opening-B-laundry-door','B · Buanderie'],
      ['p2','f-1-opening-parking-A','Parking commun · P2'],
    ]) {
      await openSituation('ferrajo',key);
      await node('.exercise-guide summary').click();
      assert.ok((await node('.exercise-guide').innerText()).includes(room));
      await capture('05-'+key);
      await node('.exercise-guide summary').click();
      const doors=await saveOpenings();
      assert.equal(doors.get(door),1);
      assert.equal(doors.get('f-1-opening-parking-ramp'),0);
    }
    await scenario.selectOption('parking-3-false');
    await openSituation('parking-3-false','parking-3-false-blind');
    const sleeves=node('.equipment-list button').filter({hasText:'Manche à air'});
    assert.equal(await sleeves.count(),0);
    assert.equal(await node('.equipment-list button').filter({hasText:'V1'}).count(),0);
    await capture('03-local');
    // A previously equipped exercise must still load and allow individual sleeve removal.
    const pendingParking=p.waitForEvent('download');
    await p.getByRole('button',{name:'Enregistrer',exact:true}).click();
    const parking=JSON.parse(readFileSync(await (await pendingParking).path()));
    const garage=parking.building.openings.find(port=>port.id==='entry--1');
    assert.equal(garage.fraction,0);
    garage.fraction=1;
    const sleeve=(x,y)=>({outlet:{x,y},floor:-1,length:10});
    parking.fans=[{id:'fan-1',position:{x:24,y:4},floor:-1,model:'mt236',nominalM3H:43000,
      speed:.8,angle:163,cone:40,pressurePa:80,active:false,
      duct:{...sleeve(13,19),joints:[sleeve(20.5,5.4),sleeve(13,8.8)]}}];
    await node('input[type=file]').setInputFiles({name:'parking.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(parking))});
    await sleeves.first().waitFor();
    assert.equal(await sleeves.count(),3);
    await p.waitForTimeout(200);
    // The scan below reads a band of the plan framed without its dimension chains.
    assert.equal(await p.getByRole('button',{name:'Cotes',exact:true}).getAttribute('aria-pressed'),'false');
    await p.waitForTimeout(100);
    const ductLine=await plan.evaluate(canvas=>{
      const {width:w,height:h}=canvas, pixels=canvas.getContext('2d').getImageData(0,0,w,h).data;
      for(let y=Math.floor(h*.64);y<h*.78;y++)for(let x=Math.floor(w*.35);x<w*.55;x++){
        const i=4*(y*w+x);
        if(pixels[i]===33 && pixels[i+1]===107 && pixels[i+2]===165)
          return {x:x*canvas.clientWidth/w,y:y*canvas.clientHeight/h};
      }
    });
    assert.ok(ductLine);
    await plan.click({position:ductLine});
    assert.equal(await node('.inspector-duct h2').innerText(),'Manche à air 3');
    await p.keyboard.press('Delete');
    assert.equal(await sleeves.count(),2);
    await sleeves.last().click();
    await p.getByRole('button',{name:'Supprimer cette manche à air'}).click();
    assert.equal(await sleeves.count(),1);
    await sleeves.first().click();
    await p.keyboard.press('Backspace');
    assert.equal(await sleeves.count(),0);
    await node('.equipment-list button').filter({hasText:'V1'}).click();
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'false');
    await scenario.selectOption('housing-true-true');
    const failedOpening=async command=>{
      await command();
      const warning=node('.toast.error');
      assert.match(await warning.innerText(),/L’exutoire ne fonctionne pas/);
      await warning.getByLabel('Fermer le message').click();
      assert.equal((await saveOpenings()).get('roof'),0);
    };
    assert.equal(await scenario.locator('option:checked').innerText(),'02 · Immeuble R+2 avec exutoire');
    assert.ok(await node('.building-section').evaluate(el=>el.nextElementSibling.classList.contains('tools-section')));
    await openSituation('housing-true-true','housing-true-true-vent-failure');
    await p.locator('.left-panel').evaluate(panel=>panel.scrollTop=0);
    await capture('02-canape');
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'1');
    const floor=value=>p.getByLabel('Niveau affiché').first().selectOption(value);
    // The vent belongs to the top storey.
    await floor('2');
    await byTitle('Régler : Exutoire en toiture').click();
    await failedOpening(()=>p.getByLabel('Ouverture partielle',{exact:true}).press('ArrowRight'));
    await failedOpening(()=>node('.binary-buttons button').getByText('Ouvert',{exact:true}).click());
    await failedOpening(()=>p.getByLabel('Ouvrir : Exutoire en toiture',{exact:true}).click());
    await mode('Plan 2D');
    const planSize=await plan.boundingBox();
    const roofY=await (await p.waitForFunction(canvas=>{
      const {width:w,height:h}=canvas;
      const pixels=canvas.getContext('2d').getImageData(0,0,w,h).data;
      for(let y=h-1;y>.5*h;y--){
        const i=4*(y*w+Math.floor(w/2));
        if(pixels[i]>130 && pixels[i+1]<95 && pixels[i+2]<110)return y*canvas.clientHeight/h;
      }
    },await plan.elementHandle())).jsonValue();
    await failedOpening(()=>plan.click({position:{x:planSize.width/2,y:roofY-12}}));
    await openSituation('housing-true-true','housing-true-true-fire');
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'1');
    await p.locator('.left-panel').evaluate(panel=>panel.scrollTop=0);
    await capture('02-cuisine');
    await floor('2');
    await toggle('Exutoire en toiture');
    assert.equal((await saveOpenings()).get('roof'),1);
    await toggle('Exutoire en toiture');
    await floor('1');
    await node('.equipment-list button').filter({hasText:'V1'}).click();
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'false');
    await node('.play-button').click();
    await p.waitForFunction(()=>document.querySelector('.time-display span').innerText!=='00:00');
    await node('.play-button').click();
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'false');
    await fanSwitch.click();
    await node('.play-button').click();
    await node('.play-button').click();
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'true');
    await p.getByRole('button',{name:'Mémoriser le départ'}).click();
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'true');
    await p.getByRole('button',{name:'Restaurer le départ'}).click();
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'false');
    await fanSwitch.click();
    await node('.reset-button').click();
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'false');
    await fanSwitch.click();
    await p.getByLabel('Vitesse du temps').selectOption('10');
    await node('.play-button').click();
    await p.waitForFunction(()=>Number(document.querySelector('.time-display span').innerText.split(':').at(-1))>=24);
    await node('.play-button').click();
    await capture('plan');
    await node('.reset-button').click();
    await node('.thermal-card summary').first().click();
    await p.getByLabel('Démonstrations').selectOption('mechanical');
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'false');
    await p.getByLabel('Démonstrations').selectOption('winter');
    await node('.thermal-card summary').first().click();
    await node('.stack-card summary').click();
    // The examples show the whole stairwell.
    await node('.view3d-canvas').waitFor();
    assert.equal(await p.getByRole('button',{name:'Immeuble',exact:true}).getAttribute('aria-pressed'),'true');
    await capture('double');
    await mode('Plan 2D');
    await floor('0');
    await toggle('Porte basse · RDC');
    assert.equal((await saveOpenings()).get('in-0'),0);
    // The lower opening can be reopened from the plan.
    const canvas=node('.plan-host canvas');
    const bounds=await canvas.boundingBox();
    // The canvas is throttled independently of the React inspector. Wait for the closed symbol.
    const door=await (await p.waitForFunction(c=>{
      const {width:w,height:h}=c;
      const pixels=c.getContext('2d').getImageData(0,0,w,h).data;
      for(let y=h-1;y>h/2;y--){
        const offset=4*(y*w+Math.floor(w/2));
        if(pixels[offset]>130&&pixels[offset+1]<95&&pixels[offset+2]<110)return y*c.clientHeight/h;
      }
    },await canvas.elementHandle())).jsonValue();
    assert.ok(door);
    await canvas.click({position:{x:bounds.width/2,y:door}});
    assert.equal((await saveOpenings()).get('in-0'),1);
    await node('.play-button').click();
    await mode('Vue 3D');await mode('Plan 2D');
    await p.waitForFunction(()=>document.querySelector('.time-display span').innerText!=='00:00');
    await node('.play-button').click();
    const time=await node('.time-display').innerText();
    const readings=await node('.stack-card').innerText();
    await mode('Vue 3D');await mode('Plan 2D');await mode('Vue 3D');
    assert.equal(await node('.time-display').innerText(),time);
    assert.equal(await node('.stack-card').innerText(),readings);
    await node('.stack-card button').click();
    await node('.compare-dialog table').waitFor();
    await node('.compare-dialog button').click();
    assert.equal(await node('.time-display').innerText(),time);
    await node('.reset-button').click();
    await node('.thermal-card summary').first().click();
    await node('input[aria-label="HSP · RDC"]').press('ArrowRight');
    await node('.climates button').last().click();
    const download=p.waitForEvent('download');
    await p.getByRole('button',{name:'Enregistrer',exact:true}).click();
    const filePath=await (await download).path();
    const saved=JSON.parse(readFileSync(filePath));
    assert.equal(saved.view.mode,'3d');
    assert.equal(saved.environment.indoorC,22);
    assert.equal(saved.building.rooms[0].height,2.51);
    assert.equal(saved.environment.temperatureC,35);
    await mode('Plan 2D');
    await node('input[type=file]').setInputFiles({name:'essai.json',mimeType:'application/json',buffer:readFileSync(filePath)});
    await node('.view3d-canvas').waitFor();
    // An exercise saved in a former section view opens on the plan.
    saved.view.mode='both';
    await node('input[type=file]').setInputFiles({name:'ancien.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(saved))});
    await node('.view3d-canvas').waitFor({state:'detached'});
    assert.equal(await byTitle('Plan 2D').getAttribute('aria-pressed'),'true');
    await noSection();
    await p.setViewportSize({width:1280,height:740});
    for(const m of ['Plan 2D','Vue 3D']){
      await mode(m);
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await node('.left-panel').evaluate(panel=>panel.scrollTo(0,0));
    for(const type of ['standard','expert']){
      await p.getByLabel('Mode de simulation').selectOption(type);
      const select=p.getByLabel('Scénario',{exact:true});
      const ids=await select.locator('option').evaluateAll(list=>list.map(o=>o.value).filter(Boolean));
      if(type==='expert'){
        assert.deepEqual(ids,['rama']);
        assert.equal(await select.inputValue(),'rama');
        assert.equal(await select.locator('option:checked').innerText(),'10 · RAMA · Caissons de formation');
        const start=p.getByLabel('Situation de départ');
        assert.equal(await start.locator('option').count(),1);
        assert.equal(await start.inputValue(),'rama-start');
      } else {
        assert.deepEqual((await select.locator('option').allTextContents()).filter(label=>/^\d/.test(label)).map(label=>label.slice(0,2)),['01','02','03','04','05','06']);
        assert.deepEqual(ids,['apartment','housing-true-true','parking-3-false','ferrajo','moliere','levels']);
      }
      for(const id of ids){
        await select.selectOption(id);
        for(const value of Object.keys(catalogue.find(preset=>preset.id===id).situations)){
          await openSituation(id,value);
          if(await fanSwitch.count())assert.equal(await fanSwitch.getAttribute('aria-checked'),'false',value);
          await byTitle('Plan 2D').click();
          assert.ok(await canvas.isVisible(),value);
        }
      }
    }
    // RAMA uses two distinct stair routes and two instructor-adjustable fires.
    const expert=p.getByLabel('Scénario',{exact:true});
    await expert.selectOption('rama');
    const fireSwitch=p.getByRole('switch',{name:'Activer le foyer',exact:true});
    assert.equal(await fireSwitch.getAttribute('aria-checked'),'true');
    assert.match(await node('.right-panel h2').innerText(),/Foyer isolé/);
    assert.match(await node('.pallet-control').innerText(),/2 palettes EURO/);
    assert.match(await node('.pallet-data').innerText(),/860 MJ/);
    assert.match(await node('.pallet-data').innerText(),/809[,.]3 MJ/);
    assert.equal(await node('.pallet-data progress').getAttribute('value'),'100');
    await p.setViewportSize({width:1440,height:900});
    await node('.right-panel .inspector-content').evaluate(panel=>panel.scrollTo(0,0));
    await p.waitForFunction(()=>!document.body.innerText.includes('Mode changé.'),null,{timeout:8000});
    await capture('rama-depart');
    await node('.play-button').click();
    await p.waitForFunction(()=>document.querySelector('.time-display span').innerText!=='00:00');
    await node('.play-button').click();
    assert.equal(await node('.export-measures').count(),0);
    assert.ok(Number(await node('.pallet-data progress').getAttribute('value'))<100);
    await expert.selectOption('rama');
    assert.equal(await node('.pallet-data progress').getAttribute('value'),'100');
    const minus=p.getByRole('button',{name:'Retirer une palette'});
    const plus=p.getByRole('button',{name:'Ajouter une palette'});
    await minus.click();
    assert.ok(await minus.isDisabled());
    assert.match(await node('.pallet-control').innerText(),/1 palette EURO/);
    await plus.click();
    await plus.click();
    assert.match(await node('.pallet-control').innerText(),/75 kg/);
    await p.getByRole('button',{name:'Manuel',exact:true}).click();
    assert.equal(await node('.pallet-control').count(),0);
    assert.equal(await p.getByLabel('Fumée nominale',{exact:true}).count(),1);
    await p.getByRole('button',{name:'Palette EURO',exact:true}).click();
    assert.equal(await p.getByLabel('Fumée nominale',{exact:true}).count(),0);
    assert.match(await node('.pallet-control').innerText(),/3 palettes EURO/);
    const saveRama=p.waitForEvent('download');
    await p.getByRole('button',{name:'Enregistrer',exact:true}).click();
    const savedRama=readFileSync(await (await saveRama).path());
    await minus.click();
    await node('input[type=file]').setInputFiles({name:'rama.json',mimeType:'application/json',buffer:savedRama});
    await node('.pallet-control').getByText('3 palettes EURO').waitFor();
    await minus.click();
    await p.setViewportSize({width:1280,height:740});
    await p.getByLabel('Niveau affiché').first().selectOption('1');
    assert.match(await node('.room-key-list').textContent(),/Grand volume/);
    await p.setViewportSize({width:1680,height:1000});
    await capture('rama-r1');
    await p.setViewportSize({width:1280,height:740});
    await mode('Plan 2D');
    await p.getByLabel('Niveau affiché').first().selectOption('0');
    await capture('rama-rdc');
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'0');
    await node('.rama-readings summary').click();
    const green=node('.rama-readings button').last();
    await green.click();
    assert.match(await green.innerText(),/Foyer isolé · RDC/);
    assert.equal(await fireSwitch.getAttribute('aria-checked'),'true');
    assert.equal(await p.getByLabel('Fumées et CO rejetés dans le local').count(),0);
    const isolation='f0-opening-isolation';
    assert.equal((await saveOpenings()).get(isolation),0);
    await node('.rama-door').click();
    assert.equal((await saveOpenings()).get(isolation),1);
    await node('.rama-door').click();
    assert.equal((await saveOpenings()).get(isolation),0);
    // Click the rightmost closed door on the plan, west of the green square.
    const hinge=await (await p.waitForFunction(c=>{
      const {width:w,height:h}=c;
      const pixels=c.getContext('2d').getImageData(0,0,w,h).data;
      for(let x=w-1;x>w*.7;x--)for(let y=Math.floor(h*.2);y<h*.55;y++) {
        const i=4*(y*w+x);
        if(pixels[i]===179 && pixels[i+1]===38 && pixels[i+2]===44)
          return {x:x*c.clientWidth/w,y:y*c.clientHeight/h+4};
      }
    },await canvas.elementHandle())).jsonValue();
    await canvas.click({position:hinge});
    assert.equal((await saveOpenings()).get(isolation),1);
    await green.click();
    await node('.rama-door').click();
    assert.equal((await saveOpenings()).get(isolation),0);
    await node('.rama-readings button').first().click();
    assert.equal(await fireSwitch.getAttribute('aria-checked'),'false');
    assert.match(await node('.rama-readings button').first().innerText(),/Éteint · 2 palettes EURO/);
    await fireSwitch.click();
    await node('.play-button').click();
    await p.waitForFunction(()=>document.querySelector('.time-display span').innerText!=='00:00');
    await node('.play-button').click();
    assert.match(await node('.rama-readings button').last().innerText(),/Activé/);
    assert.match(await node('.rama-readings button').first().innerText(),/Activé/);
    await p.setViewportSize({width:1680,height:1000});
    await node('.right-panel .inspector-content').evaluate(panel=>panel.scrollTo(0,0));
    await green.click();
    assert.ok(Number(await node('.pallet-data progress').getAttribute('value'))<100);
    await node('.rama-door').click();
    await node('.right-panel .inspector-content').evaluate(panel=>panel.scrollTo(0,0));
    await p.waitForFunction(()=>!document.body.innerText.includes('Scénario exporté'),null,{timeout:8000});
    await capture('rama-double');
    assert.deepEqual(errors,[]);
    assert.deepEqual(requests,[url]);
    console.log('OK · Plan et vue 3D, 18 situations visibles, anciens exercices, ouvrants, comparaison, pause, écran compact, zéro requête externe.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
