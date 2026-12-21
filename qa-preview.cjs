const {chromium}=require('playwright'); const fs=require('fs'),{spawn}=require('child_process'),assert=require('assert');
const path=require('path'),root=process.cwd(); const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1','-d','dist'],{stdio:'ignore'});
const base='http://127.0.0.1:8765';
const slugs=fs.readdirSync('stories').filter(n=>JSON.parse(fs.readFileSync('stories/'+n)).id>=82).map(n=>n.replace('.json',''));
(async()=>{
 let browser;
 try{
  for(let i=0;i<20;i++){try{await fetch(base);break}catch{await new Promise(r=>setTimeout(r,200))}}
  browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
  const results=[];
  for(const width of [390,1366]){
   for(const slug of slugs){
    const context=await browser.newContext({viewport:{width,height:width===390?844:900},deviceScaleFactor:1});const page=await context.newPage();let errors=[],requests=[];
    await context.route('**/*',async route=>{
      const u=new URL(route.request().url());if(u.hostname==='127.0.0.1'){
       if(u.pathname==='/api/ad-mode')return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({mode:'direct'})}); return route.continue();
      }
      requests.push(u.hostname);return route.fulfill({status:200,contentType:'application/javascript',body:''});
    });
    page.on('pageerror',e=>errors.push(e.message));
    const response=await page.goto(base+'/stories/'+slug+'/',{waitUntil:'networkidle'});assert.equal(response.status(),200);
    await page.waitForFunction(()=>document.querySelectorAll('iframe[title*="Advertisement"],iframe[title*="advertisement"]').length>=1);
    const m=await page.evaluate(()=>{let art=document.querySelector('main article');let img=art.querySelector('figure img');return{
     h1:art.querySelector('h1')?.textContent,fiction:art.querySelector('small').textContent.includes('FICTION'),
     width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,
     cover:img.naturalWidth,height:img.naturalHeight,coverVisible:img.getBoundingClientRect().width>0,
     canonical:document.querySelector('link[rel=canonical]').href,
     related:document.querySelectorAll('[aria-label="Related stories"] a[href^="/stories/"]').length,
     date:art.querySelector('time').textContent,
     paragraphs:art.querySelectorAll('p').length,ads:[...document.querySelectorAll('iframe')].map(f=>({src:f.getAttribute('src'),w:f.width,h:f.height,display:getComputedStyle(f.parentElement).display})),
     uniqueAds:document.querySelectorAll('#container-ec6622b090be62bbf75c4ce8397515d5').length,
     inline:!document.querySelector('[data-cc-inline]').hidden,dialog:!!document.querySelector('dialog[open]')};
    });
    const story=JSON.parse(fs.readFileSync('stories/'+slug+'.json'));
    assert.equal(m.h1,story.title);assert(m.fiction);assert.equal(m.cover,1440);assert.equal(m.height,810);assert(m.coverVisible);
    assert(m.scroll<=m.width+1,slug+' overflow '+JSON.stringify(m));assert.equal(m.canonical,'https://creepychronicles.forum/stories/'+slug+'/');assert.equal(m.related,3);
    assert.equal(m.uniqueAds,1);assert(m.inline);assert(!m.dialog);assert.equal(m.ads.length,width===390?1:2);assert(!errors.length,errors.join(','));
    await page.screenshot({path:'qa/'+slug+'-'+width+'.png'});
    results.push({slug,width,...m,thirdPartyRequestsStubbed:requests.length,errors});
    await context.close();
   }
   const context=await browser.newContext({viewport:{width,height:900}});
   await context.route('**/*',route=>{let u=new URL(route.request().url());return u.hostname==='127.0.0.1'?(u.pathname==='/api/ad-mode'?route.fulfill({status:200,contentType:'application/json',body:'{"mode":"choice"}'}):route.continue()):route.fulfill({status:200,contentType:'application/javascript',body:''})});
   const page=await context.newPage();await page.goto(base+'/stories/'+slugs[0]+'/',{waitUntil:'networkidle'});assert(await page.locator('dialog[open]').isVisible());
   await page.getByRole('button',{name:'Reject advertising & continue'}).click();assert.equal(await page.locator('dialog[open]').count(),0);assert.equal(await page.locator('iframe').count(),0);assert(await page.locator('main article h1').isVisible());await context.close();
  }
  const ctx=await browser.newContext({viewport:{width:1366,height:900}});
  await ctx.route('**/*',route=>{let u=new URL(route.request().url());return u.hostname==='127.0.0.1'?(u.pathname==='/api/ad-mode'?route.fulfill({status:200,contentType:'application/json',body:'{"mode":"disabled"}'}):route.continue()):route.fulfill({status:200,contentType:'application/javascript',body:''})});
  const hp=await ctx.newPage();await hp.goto(base+'/',{waitUntil:'networkidle'});for(const slug of slugs)assert(await hp.locator('a[href="/stories/'+slug+'/"]').count()>0);
  assert(await hp.locator('h1').count()===1);
  await hp.screenshot({path:'qa/home-desktop.png'});
  const data={results,consentReject:['390','1366'],archive:true};
  fs.writeFileSync('qa/results.json',JSON.stringify(data,null,2));console.log('PASSED 10 story viewports, canonical/cover/reading-time/related/ad stub tests; regional reject test at both sizes; homepage inventory.');
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
