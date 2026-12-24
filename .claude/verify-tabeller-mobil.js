#!/usr/bin/env node
/* Tabeller som är bredare än spalten på mobilen (390 px), i genomgången och i
 * övningarnas frågor och lösningar. En sådan tabell går att dra i sidled, men
 * det syns knappt: i ma3b-2.2 stod "= 1" kvar av "= 10", så att eleven läste
 * ett fel värde (2026-12-23). Skriv kortare celler, eller ge resultatet en
 * egen kolumn.
 *
 *   node .claude/verify-tabeller-mobil.js ma3b-2.2 [fler avsnitt eller prefix*]
 *   FLIKAR=1   en flik i taget, när datorn är upptagen (standard 2)
 *   BAS=http://localhost:8000/sökväg/till/worktree   för en arbetskopia
 * Kräver dev-servern på port 8000 + playwright-core i %TEMP%\pptr-test. */
const BAS = (process.env.BAS || 'http://localhost:8000').replace(/\/$/, '');
const fs = require('fs'), path = require('path');
const { chromium } = require(path.join(process.env.TEMP, 'pptr-test', 'node_modules', 'playwright-core'));
const alla = fs.readdirSync(path.join(__dirname, '..', 'data', 'teori')).filter(f => /\.md$/.test(f)).map(f => f.slice(0, -3));
const ids = [].concat(...process.argv.slice(2).map(a => a.endsWith('*') ? alla.filter(i => i.startsWith(a.slice(0, -1))) : [a]));
if (!ids.length) { console.error('Ange minst ett avsnitts-id eller prefix*'); process.exit(2); }
let fel = 0, antal = 0;
(async () => {
  const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const ko = [];
  // Avsnitt vars byggda innehåll saknar tabeller behöver ingen webbläsare
  const utan = id => {
    try { return !/\|\s*:?-{3,}|<table/i.test(fs.readFileSync(path.join(__dirname, '..', 'data', 'delar', id + '.js'), 'utf8')); }
    catch (e) { return false; }
  };
  let hoppade = 0;
  for (const id of ids) {
    if (utan(id)) { hoppade++; continue; }
    for (const v of id.endsWith('.S') ? [''] : ['', ':ovningar']) ko.push(id + v);
  }
  const mat = async (p, id) => {
      await p.goto(BAS + '/katalog.html?id=' + id, { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('.lab-article-body p, .lab-ovning', { timeout: 20000, state: 'attached' });
      await p.waitForTimeout(800);
      await p.evaluate(() => {
        document.querySelectorAll('details').forEach(d => d.open = true);
        [...document.querySelectorAll('button')].filter(x => /^(Visa lösningsförslag|Som text)$/.test(x.textContent.trim())).forEach(x => x.click());
      });
      await p.waitForTimeout(1500);
      return await p.evaluate(() => {
        const ut = [];
        document.querySelectorAll('.lab-tabell').forEach(t => {
          const tab = t.querySelector('table');
          if (!tab || !tab.offsetWidth) return;
          const rr = t.getBoundingClientRect(), ruta = t.closest('.lab-block, .lab-ovning');
          // Tabellen ska sluta före spaltens kant, inte bara före skärmens
          const s = getComputedStyle(t);
          const kant = Math.min(390, rr.right - parseFloat(s.paddingRight));
          const over = Math.round(tab.getBoundingClientRect().right - kant);
          const rad = tab.rows[0];
          const nr = t.closest('.lab-ovning');
          ut.push({ over, kol: rad.cells.length, rub: [...rad.cells].map(c => (c.querySelector('annotation') || c).textContent.trim()).join(' | ').slice(0, 70),
            nr: nr ? 'uppgift ' + ([...document.querySelectorAll('.lab-ovning')].indexOf(nr) + 1) : '' });
        });
        return ut;
      });
  };
  // En upptagen server eller en kraschad flik får tre försök, i en ny flik. En
  // sida som aldrig går att mäta är ett FEL: den är inte kontrollerad.
  const jobb = async () => {
    let id;
    while ((id = ko.shift())) {
      let r = null, orsak = '';
      for (let f = 0; f < 3 && !r; f++) {
        let p;
        try { p = await b.newPage({ viewport: { width: 390, height: 844 } }); r = await mat(p, id); }
        catch (e) { orsak = e.message.split('\n')[0]; }
        if (p) await p.close().catch(() => {});
      }
      if (!r) { fel++; console.log('FEL', id, 'gick inte att mäta:', orsak); continue; }
      antal += r.length;
      r.filter(x => x.over > 1).forEach(x => { fel++; console.log('FEL', id, x.nr, x.over + ' px för bred,', x.kol, 'kolumner:', x.rub); });
    }
  };
  await Promise.all(Array.from({ length: +process.env.FLIKAR || 2 }, jobb));
  await b.close();
  console.log(antal + ' tabeller, ' + (fel ? fel + ' fel' : 'OK: alla ryms') + ' (' + hoppade + ' avsnitt saknar tabeller)');
  process.exit(fel ? 1 : 0);
})();
