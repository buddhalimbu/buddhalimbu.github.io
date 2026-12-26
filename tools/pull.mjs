/* Copies the newest public content from the database into app/seed.js */
import fs from 'node:fs';
const s=fs.readFileSync('app/api.js','utf8'),url=s.match(/url:'([^']+)'/)[1],key=s.match(/key:'([^']+)'/)[1];
const r=await fetch(url+'/rest/v1/web_site?id=eq.1&select=data',{headers:{apikey:key}});if(!r.ok)throw new Error('database '+r.status);const row=(await r.json())[0];
if(!row?.data?.look?.pal||!Array.isArray(row.data.posts)||!Array.isArray(row.data.apps)){console.log('nothing saved yet');process.exit(0)}
const old=JSON.parse(fs.readFileSync('app/seed.js','utf8').replace(/^window\.SITE_SEED=/,'').replace(/;\s*$/,''));
fs.writeFileSync('app/seed.js','window.SITE_SEED='+JSON.stringify({...row.data,media:old.media}).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')+';\n');
for(const d of['blog','apps'])fs.rmSync(d,{recursive:true,force:true});
