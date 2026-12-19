// LOCAL DRAFT PREVIEW ONLY. Production build.mjs and publishing-audit.mjs are unmodified.
// Preview/release records are pending until actual preview and output checks pass.
import {auditSources as productionSources,auditOutput} from './publishing-audit.mjs';
import fs from 'node:fs';
export {auditOutput};
export function auditSources(stories){
 const old=stories.filter(s=>s.id<=71), drafts=stories.filter(s=>s.id>71);
 productionSources(old);
 if(old.length!==71||drafts.length!==5)throw Error('Story inventory mismatch');
 for (const s of drafts) {
  const wc=s.paragraphs.join(' ').trim().split(/\s+/).length;
  if(wc<900||wc>2500||s.summary.length<80||s.summary.length>180)throw Error('Draft editorial gate');
  for(const stage of ['research','editorial','seo','visual'])if(s.audit.stages[stage].status!=='PASS')throw Error('Draft preliminary gate missing');
  if(s.audit.stages.preview.status!=='PENDING'||s.audit.stages.release.status!=='PENDING')throw Error('Draft must not claim unperformed preview or release checks');
  const path='assets'+s.image.src,data=fs.readFileSync(path);
  if(data.length<1024||data.length>600000||data.toString('ascii',0,4)!=='RIFF'||data.toString('ascii',8,12)!=='WEBP')throw Error('Draft image gate');
 }
 console.log('Draft-only preflight: 71 existing sources passed; 5 draft research/editorial/SEO/visual records ready; preview/release pending.');
}
