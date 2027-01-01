// Turns products.csv into products.js for the website. Runs on every deploy.
// A row with a missing cell or a bad link is left out and named in the log, so one mistake never breaks the site.
import {readFileSync,writeFileSync} from 'node:fs';
const [,, src='products.csv', out='products.js']=process.argv;
const t=readFileSync(src,'utf8').replace(/^\uFEFF/,''),rows=[[]];let c='',q=false;
for(let i=0;i<t.length;i++){const x=t[i];
  if(q){if(x=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=x}
  else if(x=='"')q=true;else if(x==','){rows.at(-1).push(c);c=''}
  else if(x=='\n'){rows.at(-1).push(c);c='';rows.push([])}else if(x!='\r')c+=x}
rows.at(-1).push(c);
const [head,...body]=rows,need={guide:['link','name_en','name_hi','short_name_en','short_name_hi','line_en','line_hi'],amazon:['link','name_en','name_hi','line_en','line_hi','why_en','why_hi','check1_en','check1_hi','skip_en','skip_hi']};
const host={guide:/^https:\/\/topmate\.io\//,amazon:/^https:\/\/(link\.amazon|www\.amazon\.in|amzn\.to)\//},ids=new Set(),good=[];
for(const b of body){if(!b.some(v=>v.trim()))continue;
  const r=Object.fromEntries(head.map((h,i)=>[h.trim(),(b[i]||'').trim()]));
  if(r.show.toLowerCase()!='yes')continue;
  const bad=!need[r.type]?['type']:need[r.type].filter(k=>!r[k]);
  if(!/^[a-z0-9-]+$/.test(r.id)||ids.has(r.id))bad.push('id');
  if(host[r.type]&&!host[r.type].test(r.link))bad.push('link');
  if(bad.length){console.log(`LEFT OUT "${r.id||r.name_en}": fix ${[...new Set(bad)].join(', ')}`);continue}
  ids.add(r.id);good.push(r)}
if(!good.some(r=>r.type=='guide')){console.error('No guide row. Keeping the old products.js.');process.exit(1)}
writeFileSync(out,'const PRODUCTS='+JSON.stringify(good,null,1).replace(/</g,'\\u003c')+';\n');
console.log(good.length+' items written');
