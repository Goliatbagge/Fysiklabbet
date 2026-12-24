#!/usr/bin/env node
/* Formler som är avhuggna till höger på mobilen (390 px), i genomgången och i
 * övningarnas lösningsförslag: både fristående formler och formler i löptext.
 * De ser hela ut i källan, men slutet av räkningen syns inte. formelpassning.js
 * bryter breda formler; det här skriptet hittar dem som ändå sticker ut
 * (2026-12-23: tretton övningar i ma1c och ma3c hade felet).
 *
 *   node .claude/verify-formler-mobil.js ma3c-5.1 [fler avsnitt]
 *   BAS=http://localhost:8000/sökväg/till/worktree node … för en arbetskopia
 * Kräver dev-servern på port 8000 + playwright-core i %TEMP%\pptr-test. */
const BAS=(process.env.BAS||'http://localhost:8000').replace(/\/$/,'');let fel=0;
const path=require('path');const {chromium}=require(path.join(process.env.TEMP,'pptr-test','node_modules','playwright-core'));
(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const ko=[];for(const id of process.argv.slice(2))for(const v of /\.S$/.test(id)?['']:['',':ovningar'])ko.push(id+v);
const jobb=async()=>{const p=await b.newPage({viewport:{width:390,height:844}});let id;while((id=ko.shift())){
try{await p.goto(BAS+'/katalog.html?id='+id,{waitUntil:'domcontentloaded',timeout:90000});await p.waitForSelector('.katex, .lab-ovning-head',{timeout:60000,state:'attached'})}catch(e){if(!/\.S:ovningar$/.test(id)){fel++;console.log('INTE KONTROLLERAD '+id+' (sidan laddades inte klart)')}continue}
await p.waitForTimeout(2000);
await p.evaluate(()=>{document.querySelectorAll('details').forEach(d=>d.open=true);[...document.querySelectorAll('button')].filter(x=>/^(Visa lösningsförslag|Som text)$/.test(x.textContent.trim())).forEach(x=>x.click())});await p.waitForTimeout(3000);
const r=await p.evaluate(()=>{const ut=[];document.querySelectorAll('.katex').forEach(k=>{if(!k.offsetParent)return;const h=k.querySelector('.katex-html');if(!h)return;const bas=[...h.querySelectorAll('.base')];if(!bas.length)return;const hoger=Math.max(...bas.map(x=>x.getBoundingClientRect().right));
let e=k.parentElement,gr=1e9,sk=false;while(e&&e!==document.body){const s=getComputedStyle(e);if(s.overflowX!=='visible'){const r=e.getBoundingClientRect();gr=Math.min(gr,r.right-parseFloat(s.borderRightWidth))}e=e.parentElement}
gr=Math.min(gr,390);if(k.closest('.lab-tabell'))return;if(hoger>gr+1.5)ut.push([Math.round(hoger-gr),(k.closest('.katex-display')?'D ':'i ')+(k.querySelector('annotation')||{}).textContent.slice(0,80).replace(/\s+/g,' ')])});return ut});
if(r.length){fel++;console.log('FEL',id,JSON.stringify(r));}}};
await Promise.all([jobb(),jobb(),jobb()]);await b.close();console.log(fel?fel+' sidor med avhuggna formler':'OK: inga avhuggna formler');process.exit(fel?1:0);})();
