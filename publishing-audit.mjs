import fs from 'node:fs'
import {createHash} from 'node:crypto'
const legacy=new Set(["a-letter-from-tomorrow.json","beneath-the-floorboards.json","please-hold.json","someone-in-the-mirror.json","the-cabin-that-counted-us.json","the-door-that-wasnt-there.json","the-empty-platform.json","the-hollow-choir.json","the-house-across-the-water.json","the-house-on-briar-lane.json","the-keeper-of-borrowed-hours.json","the-last-train-home.json","the-light-at-mile-13.json","the-room-above-mine.json","the-snowplow-that-never-passed.json","the-ward-that-closed-in-winter.json","what-the-woods-remember.json"]);
export const reviewStages=["research","editorial","seo","visual","preview","release"];
const weights={"originality":20,"suspense":25,"charactersEnding":15,"language":10,"seo":10,"visual":10,"technical":10};
const fail=(file,reason)=>{throw Error('PUBLISHING AUDIT BLOCKED: '+file+' — '+reason)};
const text=v=>typeof v==='string'&&v.trim().length>0;
const words=s=>s.paragraphs.join(' ').trim().split(/\s+/).length;
const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function auditSources(stories){
 const bodies=new Set(),titles=new Set(),summaries=new Map(),images=new Set();
 for(const s of stories){
  const f=s.url.split('/').filter(Boolean).at(-1)+'.json';
  const title=norm(s.title),body=norm(s.paragraphs.join(' ')),summary=norm(s.summary);
  if(titles.has(title)||bodies.has(body))fail(f,'duplicate normalized title or story body');
  titles.add(title);bodies.add(body);
  if(!legacy.has(f)){
   const n=words(s);if(n<900||n>2500)fail(f,'story must be 900–2500 words');
   if(!text(s.originalSummary)||s.summary.length<80||s.summary.length>180)fail(f,'unique summary must be 80–180 characters');
   if(typeof s.midnight!=='boolean'||s.paragraphs.length<6)fail(f,'invalid midnight flag or story structure');
   if(!s.audit||s.audit.version!==1)fail(f,'missing audit version 1');
   const a=s.audit;
   if(!['US','CA','AU','NZ','CH','NO','DE'].includes(a.targetCountry)||!text(a.primaryKeyword)||!Array.isArray(a.secondaryKeywords)||a.secondaryKeywords.length<1||a.secondaryKeywords.some(x=>!text(x)))fail(f,'missing audience/keyword research');
   for(const stage of reviewStages){if(a.stages?.[stage]?.status!=='PASS'||!text(a.stages[stage].evidence)||a.stages[stage].evidence.trim().length<20)fail(f,'missing substantive '+stage+' review evidence');}
   let score=0;for(const [k,max] of Object.entries(weights)){const v=a.scores?.[k];if(!Number.isInteger(v)||v<0||v>max)fail(f,'invalid score '+k);score+=v;}
   if(score<90)fail(f,'editorial score below 90/100');
   if(!s.image||!text(s.image.alt)||!text(s.image.rights)||!Number.isInteger(s.image.width)||!Number.isInteger(s.image.height)||s.image.width<1000||s.image.height<500)fail(f,'missing image metadata or insufficient resolution');
   const slug=f.slice(0,-5);
   if(!new RegExp('^/story-images/'+slug+'\\.(webp|avif)$').test(s.image.src||''))fail(f,'image must use unique local slug filename');
   const path='assets'+s.image.src;if(!fs.existsSync(path))fail(f,'image file missing');
   const data=fs.readFileSync(path);if(data.length<1024||data.length>600000)fail(f,'image file size outside 1–600 KB');
   const webp=data.toString('ascii',0,4)==='RIFF'&&data.toString('ascii',8,12)==='WEBP';
   const avif=data.toString('ascii',4,8)==='ftyp'&&/avif|avis/.test(data.toString('ascii',8,32));
   if(s.image.src.endsWith('.webp')?!webp:!avif)fail(f,'image signature mismatch');
   const digest=createHash('sha256').update(data).digest('hex');if(images.has(digest))fail(f,'duplicate image bytes');images.add(digest);
  }
  if(summaries.has(summary)&&(!legacy.has(f)||!legacy.has(summaries.get(summary))))fail(f,'duplicate story summary');summaries.set(summary,f);
 }
}
export function auditOutput(stories,base,adEnabled){
 const read=p=>fs.readFileSync('dist/'+p,'utf8');
 const site=read('sitemap.xml'), feed=read('feed.xml'), home=read('index.html');
 const urls=[...site.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 if(new Set(urls).size!==urls.length)fail('sitemap','duplicate URL');
 const seen=new Set(),meta=new Set();
 for(const url of urls){
  if(!url.startsWith(base+'/'))fail('sitemap','unexpected host');
  const relative=url.slice(base.length+1),path=relative+'index.html',h=read(path);
  if((h.match(/<h1(?:\s|>)/gi)||[]).length!==1)fail(path,'requires one H1');
  if(!h.includes('rel="canonical" href="'+url+'"'))fail(path,'canonical mismatch');
  const title=h.match(/<title>(.*?)<\/title>/s)?.[1],description=h.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if(!title||!description||seen.has(title)||meta.has(description))fail(path,'missing or duplicate metadata');seen.add(title);meta.add(description);
  if(/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(h))fail(path,'unexpected noindex');
  const schema=h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];if(!schema)fail(path,'schema missing');JSON.parse(schema);
  for(const [,href] of h.matchAll(/href="(\/[^"#?]*)"/g)){
   if(href.startsWith('//'))continue;
   const p=href.slice(1)+(href.endsWith('/')?'index.html':'');
   if(!fs.existsSync('dist/'+p))fail(path,'broken internal link '+href);
  }
  const monetized=relative===''||/^(stories|categories|collections)\//.test(relative);
  const containers=(h.match(/id="container-ec6622b090be62bbf75c4ce8397515d5"/g)||[]).length;
  if(containers!==(adEnabled&&monetized?1:0))fail(path,'ad container missing or duplicated');
 }
 for(const s of stories){
  const url=base+s.url,p=s.url.slice(1)+'index.html',h=read(p);
  if(!urls.includes(url)||!feed.includes('<guid>'+url+'</guid>')||!home.includes('href="'+s.url+'"'))fail(p,'missing discovery path');
  const category=s.category;const cat=JSON.parse(fs.readFileSync('doors.json','utf8')).find(c=>c[0]===category);
  if(!read('categories/'+cat[1]+'/index.html').includes('href="'+s.url+'"'))fail(p,'missing category link');
  const related=h.match(/<section aria-label="Related stories">([\s\S]*?)<\/section>/)?.[1]||'';
  if((related.match(/href="\/stories\//g)||[]).length!==Math.min(3,stories.length-1))fail(p,'related stories missing');
  if(!legacy.has(s.url.split('/').filter(Boolean).at(-1)+'.json')){
   if(!h.includes('src="'+s.image.src+'"')||!h.includes('property="og:image"')||!fs.existsSync('dist'+s.image.src))fail(p,'featured image not published');
  }
  if(adEnabled&&words(s)>=550&&s.paragraphs.length>=6&&!h.includes('<aside data-cc-inline'))fail(p,'inline ad missing');
 }
 if(adEnabled)for(const [size,key] of Object.entries({'728x90':'cda193620521686a81af77a6ac67f8aa','300x250':'71b9892aef02b8eba335c5ef66f2dca8','160x600':'2a41e78da3d550ec711fcaaf12bb9185'})){const h=read('ad-frames/'+size+'/index.html');if(!h.includes(key)||!h.includes('noindex'))fail(size,'ad frame invalid');}
 console.log('PUBLISHING AUDIT PASSED: '+stories.length+' stories, '+urls.length+' sitemap URLs');
}
