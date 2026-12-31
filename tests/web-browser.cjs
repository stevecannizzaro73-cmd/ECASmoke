// Runs the online build in a sandboxed frame like the host's, with a stand-in for its save prompt.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const http=require('node:http');
const html=readFileSync(process.argv[2]||'dist/web/index.html','utf8');
const stub='<script>window.saves=[];window.claude={use:async()=>({save:async({filename,data})=>{if(window.refuse)throw{code:"declined"};window.saves.push({filename,text:typeof data==="string"?data:await data.text(),size:data.size??data.length});return{status:"saved"}}})}</script>';

(async()=>{
  const server=http.createServer((request,response)=>{
    response.setHeader('content-type','text/html; charset=utf-8');
    response.end(request.url==='/app'?html.replace('<head>','<head>'+stub):
      '<body style="margin:0"><iframe src="/app" sandbox="allow-scripts allow-same-origin" style="border:0;width:100vw;height:100vh"></iframe>');
  }).listen(0,'127.0.0.1');
  await new Promise(done=>server.once('listening',done));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  try {
    const page=await browser.newPage({viewport:{width:1440,height:900}});
    const errors=[];
    page.on('pageerror',error=>errors.push(String(error)));
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const app=page.frame({url:/\/app$/});
    await app.getByLabel('Situation de départ').selectOption('apartment-fire');
    await app.getByRole('button',{name:'Démarrer'}).first().click();
    await page.waitForTimeout(3000);
    await app.getByRole('button',{name:'Rapport',exact:true}).click();
    assert.doesNotMatch(await app.locator('.exercise-report').innerText(),/Temps simulé 0?0:00 /);
    await app.locator('.report-notes').fill('Note de test');
    if(process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/rapport.png'});
    await app.getByRole('button',{name:'Imprimer ou enregistrer en PDF'}).click();
    await app.waitForFunction(()=>window.saves.length===1);
    await app.getByRole('button',{name:'Fermer',exact:true}).click();
    await app.getByRole('button',{name:/^Enregistrer/}).first().click();
    await app.waitForFunction(()=>window.saves.length===2);
    await app.getByRole('button',{name:/PNG|image/i}).first().click();
    await app.waitForFunction(()=>window.saves.length===3);
    const [report,scenario,image]=await app.evaluate(()=>window.saves);
    assert.equal(report.filename,'ECASMOKE-debriefing.html');
    assert.match(report.text,/Note de test/);
    assert.match(scenario.filename,/scenario\.json$/);
    JSON.parse(scenario.text);
    assert.match(image.filename,/plan\.png$/);
    assert.ok(image.size>10000);
    await app.evaluate(()=>{window.refuse=true;});
    await app.getByRole('button',{name:/^Enregistrer/}).first().click();
    await app.getByText('Le fichier n’a pas été enregistré.').waitFor();
    if(process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/app.png'});
    const printed=await browser.newPage({viewport:{width:900,height:900}});
    await printed.setContent(report.text);
    assert.ok(await printed.getByRole('heading',{name:'Rapport de débriefing'}).isVisible());
    if(process.env.SHOTS) await printed.screenshot({path:process.env.SHOTS+'/imprime.png',fullPage:true});
    await page.setViewportSize({width:390,height:844});
    await page.waitForTimeout(500);
    assert.ok(await app.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log('web build OK');
  } finally { await browser.close(); server.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
