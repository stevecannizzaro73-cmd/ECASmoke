// Inspect the actual plan pixels with fixed smoke concentrations and outlet flows.
const {chromium}=require('playwright/test');
const assert=require('node:assert/strict');
const {readFileSync,writeFileSync}=require('node:fs');
const file=process.argv[2]||'dist/ECASMOKE-v0.32.0.html';
const html=readFileSync(file,'utf8').replace('  var Is = Pt(He(), 1);',
  'window.renderTest={paint:$b,presets:Yi,Engine:ji}; var Is = Pt(He(), 1);');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try{
    const page=await browser.newPage({offline:true});
    const url='https://ecasmoke.test/';
    await page.route(url,r=>r.fulfill({body:html,contentType:'text/html'}));
    await page.goto(url);
    const samples=await page.evaluate(()=>{
      const {paint,presets,Engine}=window.renderTest;
      const canvas=document.body.appendChild(document.createElement('canvas'));
      const ctx=canvas.getContext('2d');
      const results=[];
      for(const [preset,id] of [['apartment','entry'],['apartment','w-living'],['apartment','w-kitchen'],
        ['parking-1-false','entry--1'],['parking-1-false','lightwell-west'],['housing-true-true','roof']]){
        const scenario=presets.find(p=>p.id===preset).create();
        const port=scenario.building.openings.find(o=>o.id===id);
        for(const scale of [20,52])for(const fraction of port.kind==='window'?[.5,1]:[1]){
          port.fraction=fraction;
          const state=new Engine(scenario).snapshot();
          Object.assign(state.rooms[port.a??port.b],{massG:50,concentration:.3});
          const flow=state.flows.find(f=>f.id===id);
          flow.actualAB=port.a===null?0:1;
          flow.actualBA=port.a===null?1:0;
          const layout={size:{w:600,h:500},scale,offset:{x:300-port.center.x*scale,y:250-port.center.y*scale}};
          const props={state,scenario,floor:port.floor??0,smoke:true,flux:false,selected:{}};
          paint(canvas,props,layout);
          const pixels=ctx.getImageData(0,0,600,500).data;
          const line=Array.from({length:17},(_,i)=>{
            const x=300+port.normal.x*(i-8),y=250+port.normal.y*(i-8);
            const k=4*(600*y+x);
            return Math.min(pixels[k],pixels[k+1],pixels[k+2]);
          });
          const crop=document.createElement('canvas');
          crop.width=240;crop.height=220;
          crop.getContext('2d').drawImage(canvas,-180,-140);
          props.smoke=false;
          paint(canvas,props,layout);
          const clear=ctx.getImageData(300,250,1,1).data[0];
          results.push({id,scale,fraction,line,clear,png:crop.toDataURL()});
        }
      }
      return results;
    });
    for(const {id,scale,fraction,line,clear,png} of samples){
      if(process.env.CROP_PREFIX)writeFileSync(process.env.CROP_PREFIX+id+'-'+scale+'-'+fraction+'.png',Buffer.from(png.split(',')[1],'base64'));
      assert.ok(Math.max(...line)<249, [id,scale,fraction,line].join(' '));
      if(id==='entry')assert.equal(clear,255);
    }
    console.log('OK · '+samples.length+' contrôles du passage des fumées sur le plan.');
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
