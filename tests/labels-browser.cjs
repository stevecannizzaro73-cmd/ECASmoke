// Exercise the real canvas metrics offline. The test API only exists in the in-memory test page.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright/test');
const file = process.argv[2] || 'dist/ECASMOKE-v0.38.0.html';
const body = readFileSync(file, 'utf8').replace('  var Is = Pt(He(), 1);', `
  window.testPlan = { catalogue:Yi, floor:R, project:J1, furnish:Z1, zoom:DEFAULT_PLAN_ZOOM,
    planVolumes, roomArea, roomContains, layoutPlanLabels, planLabelCache,
    PLAN_MEASUREMENT_FONT, PLAN_NAME_FONT, PLAN_LABEL_LINE_HEIGHT };
  var Is = Pt(He(), 1);`);

async function matrix() {
  const { catalogue, floor, project, furnish, zoom, planVolumes, roomArea, roomContains,
    layoutPlanLabels, PLAN_MEASUREMENT_FONT, PLAN_NAME_FONT, PLAN_LABEL_LINE_HEIGHT } = window.testPlan;
  const ctx = document.createElement('canvas').getContext('2d');
  const metrics = { situations:0, views:0, labels:0, markers:0, external:0 };
  // Independent segment/rectangle intersection using the parameter interval on each axis.
  function crosses(box, start, end, padding) {
    let low=0, high=1;
    for(const [axis,span] of [['x','width'],['y','depth']]) {
      const min=box[axis]-padding, max=box[axis]+box[span]+padding;
      const delta=end[axis]-start[axis];
      if (!delta) {
        if(start[axis]<min || start[axis]>max)return false;
      } else {
        const a=(min-start[axis])/delta, b=(max-start[axis])/delta;
        low=Math.max(low,Math.min(a,b));
        high=Math.min(high,Math.max(a,b));
      }
    }
    return low<=high;
  }
  const overlaps=(a,b)=>a.x<b.x+b.width-.001 && b.x<a.x+a.width-.001 &&
    a.y<b.y+b.depth-.001 && b.y<a.y+a.depth-.001;
  for(const preset of catalogue)for(const key in preset.situations) {
    metrics.situations++;
    const scenario=preset.create(key);
    for(const level of new Set(scenario.building.rooms.map(floor))) {
      const groups=scenario.building.rooms.filter(r=>floor(r)===level).map(r=>r.planBuilding).filter(Boolean);
      for(const group of new Set(['',...groups])) {
        const plan=project(scenario,level,group);
        const {rooms,walls}=plan.building;
        const entries=planVolumes(plan.building);
        const pieces=new Map(rooms.map(room=>[room.id,furnish(scenario,room)]));
        const ids=entries.flatMap(e=>e.members.map(r=>r.id));
        if(ids.length!==rooms.length || rooms.some(r=>!ids.includes(r.id)))throw Error('Local manquant '+key);
        for(const entry of entries) {
          const area=entry.members.reduce((sum,room)=>sum+roomArea(room),0);
          if(!entry.name || !area || entry.area!==area.toLocaleString('fr-CH',{maximumFractionDigits:1})+' m²')
            throw Error('Nom ou surface '+entry.room.id);
        }
        const x0=Math.min(...rooms.map(r=>r.x))-.65, x1=Math.max(...rooms.map(r=>r.x+r.width))+.65;
        const y0=Math.min(...rooms.map(r=>r.y))-.65, y1=Math.max(...rooms.map(r=>r.y+r.depth))+.65;
        for(const [w,h,z] of [[405,440,1],[810,462,1],[1650,850,1],[810,462,1.6]]) {
          const scale=z*Math.min((w-44)*zoom/(x1-x0),(h-84)*zoom/(y1-y0),(w-24)/(x1-x0),(h-32)/(y1-y0));
          const X=x=>w/2+(x-(x0+x1)/2)*scale, Y=y=>h/2+(y-(y0+y1)/2)*scale;
          const overlays=[{x:12,y:12,width:150,depth:117},{x:w-132,y:12,width:120,depth:68}];
          const layout={size:{w,h},scale,overlays};
          const segments=walls.map(({start,end})=>[start,end].map(p=>({x:X(p.x),y:Y(p.y)})));
          for(const smokeWidth of [0,80]) {
            metrics.views++;
            entries.forEach(e=>e.smokeWidth=smokeWidth);
            const {labels,markers}=layoutPlanLabels(ctx,plan,entries,layout,X,Y,pieces,true);
            metrics.labels+=labels.length;
            metrics.markers+=markers.length;
            const occupied=[...overlays];
            for(const box of [...labels,...markers]) {
              const {room,area}=entries[box.number-1];
              const fail=reason=>{throw Error([reason,key,level,group,w,z,room.id,JSON.stringify(box)].join(' '));};
              if(occupied.some(other=>overlaps(box,other)))fail('Chevauchement');
              occupied.push(box);
              if(segments.some(([a,b])=>crosses(box,a,b,Math.max(2.5,scale*.08))))fail('Mur');
              if(box.external) {
                metrics.external++;
                if(!markers.some(m=>m.number===box.number))fail('Renvoi sans repère');
              } else {
                for(const x of [box.x,box.x+box.width])for(const y of [box.y,box.y+box.depth])
                  if(!roomContains(room,{x:(x-X(0))/scale,y:(y-Y(0))/scale}))fail('Hors du local');
              }
              if(box.title) {
                ctx.font=PLAN_NAME_FONT;
                const titleWidth=Math.max(...box.title.map(line=>ctx.measureText(line).width));
                ctx.font=PLAN_MEASUREMENT_FONT;
                if(Math.max(titleWidth,ctx.measureText(area).width,smokeWidth)>box.width-(box.external?20:0) ||
                   box.depth<(box.title.length+1+Number(!!smokeWidth))*PLAN_LABEL_LINE_HEIGHT)fail('Texte tronqué');
              }
            }
          }
        }
      }
    }
  }
  return metrics;
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
  try {
    const page=await browser.newPage({offline:true,viewport:{width:1280,height:760}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('https://ecasmoke.test/',r=>r.fulfill({body,contentType:'text/html'}));
    await page.goto('https://ecasmoke.test/');
    await page.evaluate(()=>document.fonts.ready);
    const results=await page.evaluate(matrix);
    assert.equal(results.situations,26);
    assert.ok(results.external>0 && results.markers>0 && results.labels>results.external);
    console.log(results);
    page.setDefaultTimeout(4000);
    await page.getByLabel('Scénario',{exact:true}).selectOption('ferrajo');
    await page.getByLabel('Niveau affiché').first().selectOption('0');
    const list=page.locator('.room-key');
    const items=list.locator('button');
    await list.locator('summary').click();
    assert.equal(await items.count(),24);
    assert.ok((await items.allInnerTexts()).every(text=>text.includes('m²')));
    await items.nth(2).click();
    assert.equal(await items.nth(2).getAttribute('aria-pressed'),'true');
    assert.equal(await list.getAttribute('open'),null);
    const canvas=page.locator('.plan-host canvas');
    // Only the clicked room is captioned. Its caption leaves with the selection.
    const captions=()=>canvas.evaluate(async c=>{
      await new Promise(done=>setTimeout(done,120));
      const {labels,markers,entries}=window.testPlan.planLabelCache.get(c.getContext('2d'));
      return [...new Set([...labels,...markers].map(box=>entries[box.number-1].room.id))];
    });
    const first=await captions();
    assert.equal(first.length,1);
    await items.nth(5).evaluate(node=>node.click());
    const second=await captions();
    assert.equal(second.length,1);
    assert.notDeepEqual(second,first);
    await page.getByLabel('Grille',{exact:true}).waitFor({state:'detached'});
    const download=page.waitForEvent('download');
    await page.getByLabel('Exporter l’image du plan').click();
    assert.match((await download).suggestedFilename(),/-plan.png$/);
    await page.getByLabel('Niveau affiché').first().selectOption('-1');
    await list.locator('summary').click();
    const cellars=items.filter({hasText:'Caves A'});
    const surface=await cellars.locator('b').innerText();
    await cellars.click();
    assert.ok((await page.locator('.room-properties').innerText()).includes(surface));
    await page.locator('[title="Double vue"]').click();
    await list.locator('summary').click();
    assert.ok(await items.first().isVisible());
    await list.locator('summary').press('Escape');
    assert.equal(await list.getAttribute('open'),null);
    await page.setViewportSize({width:2560,height:1080});
    await page.getByLabel('Replier le panneau de préparation').click();
    await page.getByLabel('Replier l’inspecteur').click();
    await page.waitForTimeout(350);
    assert.ok((await canvas.boundingBox()).width>1100);
    const otherFonts=await page.evaluate(()=>Array.from(document.querySelectorAll('body *'))
      .filter(node=>node.getClientRects().length && node.textContent.trim() && !getComputedStyle(node).fontFamily.startsWith('Inter'))
      .map(node=>[node.tagName,node.className,getComputedStyle(node).fontFamily]).slice(0,10));
    assert.deepEqual(otherFonts,[]);
    assert.deepEqual(errors,[]);
    console.log('OK · Polices, étiquette du seul local sélectionné, export PNG.');
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
