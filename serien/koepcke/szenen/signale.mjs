// node signale.mjs folge01 : schreibt folge01/signale.json (Panel-Einschlaege und Lautwoerter mit Zeit) fuer klang.py
import {createRequire} from 'module';import fs from 'fs';import path from 'path';const {chromium}=createRequire(import.meta.url)('playwright');
const o=process.argv[2],b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(o,'index.html'));await p.waitForFunction('window.READY===true');
const r=await p.evaluate(()=>{for(let t=0;t<DUR;t+=.4)render(t);return{panel:[...SIG.p].sort((a,b)=>a-b),wort:Object.fromEntries(SIG.w)}});
fs.writeFileSync(o+'/signale.json',JSON.stringify(r));console.log(o,r.panel.length,JSON.stringify(r.wort));await b.close();
