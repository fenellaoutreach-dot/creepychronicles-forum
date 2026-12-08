const RW=["They are lighter than you think, and always closer.","Every window is lit. Nobody is home.","The trees lean toward whoever lies. Keep walking.","If the machines go quiet, do not ask why.","The last train has already left. You are still on it.","You know who is in the glass. Do not look.","Do not follow the light. It follows you.","The clock has stopped. You haven’t.","Open it. It has been open all along."];
const TH=[["#090c12","#cfe6ff"],["#0d0808","#ffd9a8"],["#0b0a05","#ff9a6b"],["#05100f","#7dffe6"],["#07090f","#a9c1ff"],["#0c0612","#e0a8ff"],["#050505","#fffbd0"],["#0e0505","#ff6b5e"],["#030308","#fff2a8"]];
import fs from 'node:fs'
const read=p=>fs.readFileSync(p,'utf8'), json=p=>JSON.parse(read(p))
const base='https://creepychronicles.forum', C=json('doors.json')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const S=fs.readdirSync('stories').filter(f=>f.endsWith('.json')).map(f=>{
 const s=json('stories/'+f)
 if(!/^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(f)||!Number.isSafeInteger(s.id)||s.id<1||!s.title?.trim()||!C.slice(0,8).some(c=>c[0]===s.category)||![1,2,3,4,5].includes(s.dread)||!Array.isArray(s.paragraphs)||!s.paragraphs.length||s.paragraphs.some(p=>!p.trim()))throw Error(f)
 return {...s,summary:s.summary?.trim()||s.paragraphs[0].slice(0,160),url:'/stories/'+f.slice(0,-5)+'/',time:Math.ceil(s.paragraphs.join(' ').trim().split(/\s+/).length/210),num:String(s.id).padStart(3,'0')}
}).sort((a,b)=>b.id-a.id)
for(const field of ['id','title','url'])if(new Set(S.map(s=>s[field])).size!==S.length)throw Error('Duplicate '+field)
fs.rmSync('dist',{recursive:true,force:true})
function save(p,v){let f='dist/'+p;fs.mkdirSync(f.slice(0,f.lastIndexOf('/')),{recursive:true});fs.writeFileSync(f,v)}
const head=(u,t,d,type='WebSite')=>`<title>${esc(t)}</title><meta name="description" content="${esc(d)}"><link rel="canonical" href="${base+u}"><link rel="alternate" type="application/rss+xml" href="/feed.xml"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${base+u}"><meta property="og:type" content="${type==='ShortStory'?'article':'website'}"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':type,name:t,url:base+u,description:d,inLanguage:'en'}).replaceAll('<','\\u003c')}</script>`
const code=fs.existsSync('adsterra.html')?read('adsterra.html').trim():''
const ad=code?`<aside style="padding:24px 0;text-align:center;background:#100e0b;color:#eee;font:11px monospace">ADVERTISEMENT<br><br>${code}</aside>`:''
const id=c=>'cat-'+c[1].replaceAll('/','-')
const card=(s,cls='note')=>`<a class="${cls}" style="--r:${(s.id%5-2)*.7}deg" href="${s.url}"><small><span>CASE ${s.num}</span><span>${s.time} MIN</span></small><b>${esc(s.title)}</b>${cls==='note'?'<p class="teaser">'+esc(s.summary)+'</p>':''}<span>${s.category} · ${'☠'.repeat(s.dread)}</span></a>`
const rooms=C.map((c,k)=>{
 const list=S.filter(s=>k===8?s.midnight:s.category===c[0]);c[2]=list.length
 return `<section class="room th${k}" id="${id(c)}" style="--b:${TH[k][0]};--c:${TH[k][1]}"><div class="bg"></div><div class="eyes">${'<i class="ey" style="--t:5s"></i>'.repeat(6)}</div><div class="in"><small class="tag">ROOM 0${k+1} · ${c[3]}</small><h2 class="gl" data-t="${c[0]}">${c[0]}</h2><p class="whis">${RW[k]}</p><div class="grid">${list.map(s=>card(s,'card')).join('')}</div><p class="back"><a href="#hero">↑ Hallway</a><a href="#exits">All doors</a></p></div></section>`
}).join('')
const parts={HEAD:head('/','Creepy Chronicles | Short Horror Stories','Explore a haunted hallway or read ghost stories, folk horror and strange tales from the Midnight Collection.'),CSS:read('extra.css')+'\n.note{display:flex;flex-direction:column}.note .teaser{font:17px/1.4 Georgia,serif;margin:4px 0 16px;flex:1;color:#382912}.note>span{margin-top:auto}',C:JSON.stringify(C),COUNT:S.length,GRID:S.map(s=>card(s)).join(''),EXITS:C.map(c=>`<a href="#${id(c)}">${c[0]}<em>${c[2]}</em></a>`).join(''),ROOMS:rooms,AD:ad}
save('index.html',read('hall.html').replace(/@@(\w+)@@/g,(_,k)=>parts[k]))
const page=(h,b)=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${h}<style>
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 10% 0,#2d2017,transparent 55%),#0c0b09;color:#ede4cf;font:clamp(20px,2vw,24px)/1.72 Georgia,serif}main{max-width:740px;margin:auto;padding:30px 6vw 80px;padding-inline:min(6vw,36px)}nav,footer,small{display:flex;gap:16px;justify-content:space-between;flex-wrap:wrap;font:12px/1.6 monospace;letter-spacing:.09em;color:#d7bc7e}nav,footer{padding:22px 0;border-block:1px solid #89734466}small{margin-top:70px;color:#ed987f}h1{font:400 clamp(44px,7vw,80px)/1.04 Georgia;letter-spacing:-.04em;margin:18px 0 44px;text-wrap:balance}a{color:inherit;text-underline-offset:5px}a:hover{color:white}article p:first-of-type:first-letter{float:left;font-size:3.5em;line-height:.88;padding:6px 10px 0 0;color:#e6c47c}article p:last-child{color:#ffcbad}hr{width:42px;margin:48px auto;border:1px solid #a83422}footer{margin-top:50px}</style></head><body><main><nav><a href="/">CREEPY CHRONICLES</a><a href="/#files">ALL STORIES</a></nav>${b}<footer><a href="/#exits">Categories</a><a href="/privacy/">Privacy &amp; ads</a><a href="/feed.xml">RSS</a></footer></main></body></html>`
for(const [i,s] of S.entries()){
 const next=S[(i+1)%S.length],c=C.find(c=>c[0]===s.category)
 save(s.url.slice(1)+'index.html',page(head(s.url,s.title+' | Creepy Chronicles',s.summary,'ShortStory'),`<article><small>CASE ${s.num} · <a href="/#${id(c)}">${s.category}</a> · ${s.time} MIN</small><h1>${esc(s.title)}</h1>${s.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')}</article><hr>${ad}<small>READ NEXT</small><a href="${next.url}">${esc(next.title)} →</a>`))
}
save('privacy/index.html',page(head('/privacy/','Privacy & Ads | Creepy Chronicles','How reading and advertising work here.','WebPage'),`<h1>Privacy &amp; ads</h1><p>These stories are fiction. Reading requires no account. There are no public profiles, comments or submission forms.</p><p>Our hosting provider may process request details such as your IP address and browser type to deliver pages and protect the site.</p><p>${code?'Adsterra supplies advertising on the archive and story pages. Its partners may use cookies and device information to measure or select ads. You can restrict cookies in your browser.':'Advertising is currently disabled. These pages do not load Adsterra scripts.'}</p>`))
save('404.html',page('<title>Lost in the hallway</title><meta name="robots" content="noindex">','<h1>That door is gone.</h1><a href="/#files">Find another story</a>'))
save('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/privacy/',...S.map(s=>s.url)].map(u=>'<url><loc>'+base+u+'</loc></url>').join('')+'</urlset>')
save('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
save('feed.xml','<rss version="2.0"><channel><title>Creepy Chronicles</title><description>Short horror fiction</description><link>'+base+'/</link>'+S.map(s=>`<item><title>${esc(s.title)}</title><link>${base+s.url}</link><guid>${base+s.url}</guid><description>${esc(s.summary)}</description></item>`).join('')+'</channel></rss>')
save('_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n')
console.log(S.length+' stories built')
