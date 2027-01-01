// Run separately with Playwright after scripts/build.py. No browser dependency in the shipped HTML.
const assert=require('node:assert/strict');
const {readFileSync,mkdirSync}=require('node:fs');
const {chromium}=require('playwright/test');
const file=process.argv[2] || 'dist/ECASMOKE-v0.38.0.html';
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
    const checkClick=async(leftId,rightId,index)=>{
      const before=await saveOpenings();
      const [left,right]=await Promise.all([leftId,rightId].map(id=>
        node('.cut-stage [data-element="'+id+'"]').boundingBox()));
      assert.ok(left.x+left.width/2<right.x+right.width/2,leftId+' before '+rightId);
      const target=[left,right][index];
      await p.mouse.click(target.x+target.width/2,target.y+target.height/2);
      const after=await saveOpenings();
      assert.deepEqual([...before.keys()].filter(k=>after.get(k)!==before.get(k)),[[leftId,rightId][index]]);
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
    await scenario.selectOption('moliere');
    await mode('Double vue');
    const office='f0-opening-office-';
    await checkClick(office+'south-west',office+'south-east',0);
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'0');
    await checkClick(office+'ne-north',office+'ne-east',1);
    await p.getByLabel('Orientation de la coupe').selectOption('cross');
    await checkClick(office+'south-east',office+'south-west',0);
    await scenario.selectOption('ferrajo');
    const situation=p.getByLabel('Situation de départ');
    for (const [key,door,room] of [
      ['laundry','f-1-opening-B-laundry-door','B · Buanderie'],
      ['p2','f-1-opening-parking-A','Parking commun · P2'],
    ]) {
      await situation.selectOption(key);
      await node('.exercise-guide summary').click();
      assert.ok((await node('.exercise-guide').innerText()).includes(room));
      await capture('05-'+key);
      await node('.exercise-guide summary').click();
      const doors=await saveOpenings();
      assert.equal(doors.get(door),1);
      assert.equal(doors.get('f-1-opening-parking-ramp'),0);
    }
    await situation.selectOption('empty');
    await mode('Double vue');
    await p.getByLabel('Orientation de la coupe').selectOption('long');
    await checkClick('f0-A-opening-left-day-west','f0-A-opening-left-day-north',0);
    assert.equal(await p.getByLabel('Bâtiment affiché').inputValue(),'');
    await scenario.selectOption('apartment');
    await mode('Double vue');
    await p.getByLabel('Orientation de la coupe').selectOption('auto');
    await checkClick('d-living','d-bedroom2',1);
    await mode('Plan 2D');
    await scenario.selectOption('parking-1-false');
    await situation.selectOption('parking-1-false-blind');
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
    parking.fans=[{id:'fan-1',position:{x:25,y:4},floor:-1,model:'mt236',nominalM3H:43000,
      speed:.8,angle:163,cone:40,pressurePa:80,active:false,
      duct:{...sleeve(13,19),joints:[sleeve(20.5,5.4),sleeve(13,8.8)]}}];
    await node('input[type=file]').setInputFiles({name:'parking.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(parking))});
    await sleeves.first().waitFor();
    assert.equal(await sleeves.count(),3);
    await p.waitForTimeout(200);
    // The scan below reads a band of the plan framed without its dimension chains.
    await p.getByRole('button',{name:'Cotes',exact:true}).click();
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
    const kitchenSituation=p.getByLabel('Situation de départ');
    const roof=node('.cut-stage [data-element="roof"]');
    const failedOpening=async command=>{
      await command();
      const warning=node('.toast.error');
      assert.match(await warning.innerText(),/L’exutoire ne fonctionne pas/);
      await warning.getByLabel('Fermer le message').click();
      assert.equal((await saveOpenings()).get('roof'),0);
    };
    assert.equal(await scenario.locator('option:checked').innerText(),'02 · Immeuble R+1 avec exutoire');
    assert.ok(await node('.building-section').evaluate(el=>el.nextElementSibling.classList.contains('tools-section')));
    await kitchenSituation.selectOption('housing-true-true-vent-failure');
    await p.locator('.left-panel').evaluate(panel=>panel.scrollTop=0);
    await capture('02-canape');
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'1');
    await mode('Coupe verticale');
    await failedOpening(()=>roof.click());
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
    await kitchenSituation.selectOption('housing-true-true-fire');
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'1');
    await p.locator('.left-panel').evaluate(panel=>panel.scrollTop=0);
    await capture('02-cuisine');
    await mode('Coupe verticale');
    await roof.click();
    assert.equal((await saveOpenings()).get('roof'),1);
    await roof.click();
    await mode('Plan 2D');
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
    await mode('Coupe verticale');
    await node('.cut-stage [data-element="entry-0"]').click();
    await node('.cut-stage [data-element="stair-1"] rect').first().click({position:{x:20,y:26}});
    await mode('Plan 2D');
    await p.getByLabel('Vitesse du temps').selectOption('10');
    await node('.play-button').click();
    await p.waitForFunction(()=>Number(document.querySelector('.time-display span').innerText.split(':').at(-1))>=24);
    await node('.play-button').click();
    await capture('plan');
    await mode('Coupe verticale');
    assert.equal(await node('.cut-stage [data-element="stair-1"]').count(),1);
    await node('.cut-stage [data-element="stair-1"] rect').first().click({position:{x:20,y:26}});
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'1');
    await capture('coupe');
    const stairSmoke=level=>node('[data-element="stair-'+level+'"] [data-smoke] rect');
    const early=Number(await stairSmoke(1).getAttribute('opacity'));
    assert.ok(early>0 && early<.5);
    await node('.play-button').click();
    await p.waitForFunction(()=>Number(document.querySelector('.time-display span').innerText.split(':')[0])>=2,null,{timeout:22000});
    await node('.play-button').click();
    assert.ok(Number(await stairSmoke(1).getAttribute('opacity'))>early);
    assert.ok(Number(await stairSmoke(1).getAttribute('opacity'))>Number(await stairSmoke(2).getAttribute('opacity')));
    assert.equal(await node('[data-flow="stairs-1"]').count(),2);
    await capture('fumee');
    await node('.reset-button').click();
    assert.equal(await node('[data-smoke]').count(),0);
    assert.equal(await node('[data-element="stair-0"] rect').first().getAttribute('fill'),'white');
    await node('.thermal-card summary').first().click();
    await p.getByLabel('Démonstrations').selectOption('mechanical');
    assert.equal(await fanSwitch.getAttribute('aria-checked'),'false');
    await p.getByLabel('Démonstrations').selectOption('winter');
    await node('.thermal-card summary').first().click();
    await node('.stack-card summary').click();
    await node('.cut-stage [data-element="stair-2"]').waitFor();
    await capture('double');
    const inlet=node('[data-element="in-0"]');
    const flow=node('[data-flow="link-1"]');
    assert.equal(await flow.count(),1);
    await inlet.click();
    assert.equal(await flow.count(),0);
    assert.ok((await node('.right-panel').innerText()).includes('Porte basse'));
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
    assert.equal(await flow.count(),1);
    await canvas.click({position:{x:bounds.width/2,y:bounds.height*.64}});
    assert.ok(await node('[data-element="stair-0"] rect[stroke-dasharray]').count());
    await node('.view-divider').press('ArrowLeft');
    assert.equal(await node('.view-divider').getAttribute('aria-valuenow'),'55');
    await p.getByLabel('Orientation de la coupe').selectOption('long');
    const line=node('.cut-line');
    const bb=await line.boundingBox();
    await p.mouse.move(bb.x+bb.width*.6,bb.y+6);
    await p.mouse.down();await p.mouse.move(bb.x+bb.width*.6,bb.y+46,{steps:5});await p.mouse.up();
    assert.ok(+(await line.getAttribute('aria-valuenow'))>50);
    await p.getByLabel('Orientation de la coupe').selectOption('cross');
    assert.equal(await node('.cut-line.cross').count(),1);
    await p.getByLabel('Orientation de la coupe').selectOption('auto');
    await node('.play-button').click();
    await mode('Plan 2D');await mode('Coupe verticale');
    await p.waitForFunction(()=>document.querySelector('.time-display span').innerText!=='00:00');
    await node('.play-button').click();
    const time=await node('.time-display').innerText();
    const readings=await node('.stack-card').innerText();
    await mode('Double vue');await mode('Plan 2D');await mode('Double vue');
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
    assert.equal(saved.view.mode,'both');
    assert.equal(saved.environment.indoorC,22);
    assert.equal(saved.building.rooms[0].height,2.51);
    assert.equal(saved.environment.temperatureC,35);
    await mode('Plan 2D');
    await node('input[type=file]').setInputFiles({name:'essai.json',mimeType:'application/json',buffer:readFileSync(filePath)});
    await node('.view-divider').waitFor();
    assert.equal(await node('.view-divider').getAttribute('aria-valuenow'),'55');
    await p.setViewportSize({width:1280,height:740});
    for(const m of ['Plan 2D','Coupe verticale','Double vue']){
      await mode(m);
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await node('.cut-tools summary').click();
    await node('.cut-options').getByText('Tableau des volumes').click();
    assert.ok(await node('.section-view').count());
    await node('.cut-options').getByText('Tableau des volumes').click();
    await node('.cut-tools summary').click();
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
        assert.deepEqual((await select.locator('option').allTextContents()).filter(label=>/^\d/.test(label)).map(label=>label.slice(0,2)),['01','02','03','04','05','06','07']);
        assert.deepEqual(ids,['apartment','housing-true-true','parking-1-false','parking-3-false','ferrajo','moliere','levels']);
      }
      for(const id of ids){
        await select.selectOption(id);
        const situations=p.getByLabel('Situation de départ');
        for(const value of await situations.locator('option').evaluateAll(list=>list.map(o=>o.value))){
          await situations.selectOption(value);
          if(await fanSwitch.count())assert.equal(await fanSwitch.getAttribute('aria-checked'),'false',value);
          await byTitle('Double vue').click();
          assert.ok(await node('.cut-stage svg').isVisible(),value);
          assert.ok(await canvas.isVisible(),value);
        }
      }
    }
    // RAMA uses two distinct stair routes and two instructor-adjustable fires.
    const expert=p.getByLabel('Scénario',{exact:true});
    await expert.selectOption('rama');
    const cut=p.getByLabel('Orientation de la coupe');
    assert.equal(await cut.inputValue(),'rear');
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
    await cut.selectOption('front');
    assert.equal(await cut.inputValue(),'front');
    assert.equal(await node('.cut-stage [data-element="f0-south"]').count(),1);
    assert.equal(await node('.cut-stage [data-element="f0-north"]').count(),0);
    const hall=node('.cut-stage [data-element="f1-hall"]');
    // Click the actual blue-frame area beyond the south wall, independently
    // of the shortcut's selector, to catch interception by the floor button.
    const frame=await node('.cut-stage [data-element="0"] rect').first().boundingBox();
    const south=await node('.cut-stage [data-element="f0-south"] rect').first().boundingBox();
    await p.mouse.click((south.x+south.width+frame.x+frame.width)/2,frame.y+frame.height/2);
    assert.equal(await cut.inputValue(),'rear');
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'0');
    assert.equal(await node('.right-panel h2').filter({hasText:'Caisson nord'}).count(),1);
    assert.equal(await node('.cut-stage [data-element="f0-north"] rect[stroke-dasharray]').count(),1);
    assert.equal(await node('.cut-stage [data-element="f0-isolated"]').count(),1);
    const cell=node('.cut-stage [data-element="f0-isolated"]');
    assert.match(await cell.textContent(),/Foyer isolé/);
    const boundsCell=await cell.locator('rect').first().boundingBox();
    const flame=await node('.cut-stage [aria-label="Foyer isolé"]').boundingBox();
    assert.ok(flame.x>boundsCell.x+boundsCell.width/2 && flame.y>boundsCell.y+boundsCell.height/2);
    assert.equal((await saveOpenings()).get('f0-opening-isolation'),0);
    await cut.selectOption('front');
    await node('.cut-stage [data-element="f0-south"] rect').first().click({position:{x:12,y:10}});
    assert.equal(await node('.right-panel h2').filter({hasText:'Caisson sud'}).count(),1);
    assert.match(await hall.textContent(),/Grand volume/);
    await hall.locator('rect').first().click({position:{x:15,y:12}});
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'1');
    assert.match(await node('.room-key-list').textContent(),/Grand volume/);
    assert.equal(await node('.right-panel h2').filter({hasText:'Grand volume'}).count(),1);
    await p.setViewportSize({width:1680,height:1000});
    await capture('rama-r1');
    await p.setViewportSize({width:1280,height:740});
    await cut.selectOption('rear');
    assert.equal(await node('.cut-stage [data-element="f0-north"]').count(),1);
    assert.equal(await node('.cut-stage [data-element="rama-straight"]').count(),1);
    assert.equal(await node('.cut-stage [data-element="rama-spiral"]').count(),1);
    await mode('Plan 2D');
    await p.getByLabel('Niveau affiché').first().selectOption('0');
    await capture('rama-rdc');
    await mode('Coupe verticale');
    await capture('rama-arriere');
    await mode('Double vue');
    assert.equal(await p.getByLabel('Niveau affiché').first().inputValue(),'0');
    await node('.rama-readings summary').click();
    const green=node('.rama-readings button').last();
    await green.click();
    assert.match(await green.innerText(),/Foyer isolé · RDC/);
    assert.equal(await fireSwitch.getAttribute('aria-checked'),'true');
    assert.equal(await cut.inputValue(),'rear');
    assert.equal(await p.getByLabel('Fumées et CO rejetés dans le local').count(),0);
    const isolation='f0-opening-isolation';
    const symbol=node('.cut-stage [data-element="'+isolation+'"]');
    assert.equal((await saveOpenings()).get(isolation),0);
    await node('.rama-door').click();
    assert.equal((await saveOpenings()).get(isolation),1);
    await symbol.click();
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
    await symbol.click();
    assert.equal((await saveOpenings()).get(isolation),0);
    await node('.rama-readings button').first().click();
    assert.equal(await fireSwitch.getAttribute('aria-checked'),'false');
    assert.match(await node('.rama-readings button').first().innerText(),/Éteint · 2 palettes EURO/);
    await fireSwitch.click();
    assert.equal(await cut.inputValue(),'front');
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
    console.log('OK · 3 modes, 20 situations visibles, changement d’étage, ouverture dans les deux vues, ligne, calques, comparaison, pause, écran compact, zéro requête externe.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
