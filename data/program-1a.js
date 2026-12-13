// Matematik nivå 1a och 2a: programvarianter (se .claude/ma1a/PLAN.md,
// avsnitt 2, och .claude/ma2a/PLAN.md). Båda kurserna läses på samma
// yrkesprogram och delar programvalet: en elev som valt Bygg i 1a ser
// byggvarianten i 2a utan att välja igen. Kurserna med varianter räknas
// upp i KURSER nedan (prefixen på avsnittens id).
//
// Varje tillämpningsuppgift i 1a (exempel i genomgångarna och övningar med
// ett sammanhang) finns i en variant per yrkesprogram. Eleven väljer sitt
// program en gång, och sedan visas programmets variant överallt i kursen.
// Innan eleven valt (eller med "Inget program") visas grundvarianten
// `standard` ("Inget program"), som inte är knuten till något yrke.
//
// Valet sparas i localStorage ('ma1aProgram') och kan sättas med
// ?program=bygg i adressen, så att en lärare kan dela länkar till sin klass.
// Ett byte av program laddar om sidan: varianterna väljs EN gång, när
// sidan läses in (tillampaTeori/tillampaOvningar nedan), så att alla
// cachar och presentationsläget bygger på samma text.
//
// TEORIN (md): inuti ::: exempel ligger ett block per program:
//     ::: variant standard
//     **frågestam …**
//     ::: handskrift
//     typ: ma1a-forandringsfaktor
//     variant: standard
//     :::
//     ::: textlosning
//     …
//     :::
//     :::
//     ::: variant bygg
//     …
//     :::
// filtreraMd() behåller den valda varianten (annars standard), tar bort
// variant-raderna och lägger in programväxeln först i frågestammen.
//
// ÖVNINGARNA: fältet `varianter` i data/ovningar.js. Toppnivåns fält är
// grundvarianten, och en variant ärver allt den inte själv anger.
//
// Programväxlarna (.ma1a-programrad överst i kursen och .ma1a-variantval
// vid varje uppgift med varianter) fylls av en MutationObserver här i
// filen, så att de fungerar i teorin, presentationsläget och övningarna
// utan att varje renderare behöver anropa något.

window.MA1A_PROGRAM = (function () {
  const PROGRAM = [
    { id: 'barn', namn: 'Barn- och fritidsprogrammet', kort: 'Barn och fritid', inriktning: 'pedagogik, fritid och stöd' },
    { id: 'bygg', namn: 'Bygg- och anläggningsprogrammet', kort: 'Bygg och anläggning', inriktning: 'byggande, renovering och anläggning' },
    { id: 'el', namn: 'El- och energiprogrammet', kort: 'El och energi', inriktning: 'el, energi, automation och data' },
    { id: 'fordon', namn: 'Fordons- och transportprogrammet', kort: 'Fordon och transport', inriktning: 'fordon, service och transporter' },
    { id: 'frisor', namn: 'Frisör- och stylistprogrammet', kort: 'Frisör och stylist', inriktning: 'hår, styling och skönhetsyrken' },
    { id: 'handel', namn: 'Försäljnings- och serviceprogrammet', kort: 'Försäljning och service', inriktning: 'handel, service och kundkontakt' },
    { id: 'hotell', namn: 'Hotell- och turismprogrammet', kort: 'Hotell och turism', inriktning: 'hotell, turism och värdskap' },
    { id: 'industri', namn: 'Industritekniska programmet', kort: 'Industriteknik', inriktning: 'produktion, maskiner och teknik' },
    { id: 'natur', namn: 'Naturbruksprogrammet', kort: 'Naturbruk', inriktning: 'djur, växter, skog, mark och naturturism' },
    { id: 'restaurang', namn: 'Restaurang- och livsmedelsprogrammet', kort: 'Restaurang och livsmedel', inriktning: 'mat, servering, bageri och konditori' },
    { id: 'vvs', namn: 'VVS- och fastighetsprogrammet', kort: 'VVS och fastighet', inriktning: 'VVS, fastighet och tekniska system' },
    { id: 'vard', namn: 'Vård- och omsorgsprogrammet', kort: 'Vård och omsorg', inriktning: 'vård, omsorg och människonära arbete' },
  ];
  const STANDARD = 'standard';
  // Kurser med programvarianter. Lägg till kurskoden här för en ny
  // yrkesprogramskurs; allt annat i filen följer med.
  const KURSER = ['ma1a', 'ma2a'];
  const harVarianter = (id) => KURSER.some((k) => id.indexOf(k + '-') === 0);
  const NYCKEL = 'ma1aProgram';
  const IDN = PROGRAM.map((p) => p.id);
  const giltigt = (id) => IDN.indexOf(id) >= 0;

  // Valt program: ?program= i adressen vinner (och sparas), annars
  // localStorage, annars grundvarianten.
  function hamta() {
    if (typeof window === 'undefined' || !window.location) return STANDARD;
    let franAdress = null;
    try { franAdress = new URLSearchParams(window.location.search).get('program'); } catch (e) { /* */ }
    if (franAdress !== null) {
      const id = giltigt(franAdress) ? franAdress : STANDARD;
      try { localStorage.setItem(NYCKEL, id); } catch (e) { /* */ }
      return id;
    }
    let sparat = null;
    try { sparat = localStorage.getItem(NYCKEL); } catch (e) { /* */ }
    return giltigt(sparat) ? sparat : STANDARD;
  }
  const VALT = hamta();

  function satt(id) {
    const nytt = giltigt(id) ? id : STANDARD;
    try { localStorage.setItem(NYCKEL, nytt); } catch (e) { /* */ }
    // Står programmet i adressen skrivs det om där, annars vinner den
    // gamla adressen vid omladdningen.
    const url = new URL(window.location.href);
    if (url.searchParams.has('program')) {
      if (nytt === STANDARD) url.searchParams.delete('program');
      else url.searchParams.set('program', nytt);
      window.location.replace(url.toString());
    } else {
      window.location.reload();
    }
  }

  const MARKOR = '<span class="ma1a-variantval no-i18n no-begrepp"></span>';

  // Behåll den valda varianten i varje grupp av ::: variant-block.
  // Ett block öppnas med en rad "::: namn …" och stängs med en ensam
  // ":::"; djupet räknas så att nästlade block (handskrift, textlosning,
  // figur) följer med sin variant.
  function filtreraMd(md, prog) {
    prog = prog || VALT;
    if (!md || !/^:::\s*variant\s/m.test(md)) return md;
    const rader = md.split('\n');
    const ut = [];
    let i = 0;
    while (i < rader.length) {
      if (!/^:::\s*variant\s+\S+/.test(rader[i])) { ut.push(rader[i]); i++; continue; }
      // En grupp: variant-block direkt efter varandra (tomrader emellan).
      const grupp = {};
      let ordning = [];
      while (i < rader.length) {
        const m = rader[i].match(/^:::\s*variant\s+(\S+)\s*$/);
        if (!m) {
          if (/^\s*$/.test(rader[i])) { i++; continue; }
          break;
        }
        let djup = 1, j = i + 1;
        const inre = [];
        for (; j < rader.length; j++) {
          if (/^:::\s*$/.test(rader[j])) { djup--; if (djup === 0) break; }
          else if (/^:::\s*\S/.test(rader[j])) djup++;
          inre.push(rader[j]);
        }
        grupp[m[1]] = inre;
        ordning.push(m[1]);
        i = j + 1;
      }
      const vald = grupp[prog] ? prog : (grupp[STANDARD] ? STANDARD : ordning[0]);
      const inre = (grupp[vald] || []).slice();
      // Programväxeln först i frågestammen (första textraden som inte är
      // ett block), så att den hör till uppgiftens steg i presentationen.
      const k = inre.findIndex((r) => r.trim() && !/^:::/.test(r));
      if (k >= 0) inre[k] = MARKOR + inre[k];
      ut.push(...inre);
      ut.push('');
    }
    return ut.join('\n');
  }

  function tillampaTeori(TEORI) {
    if (!TEORI) return;
    for (const id of Object.keys(TEORI)) {
      if (harVarianter(id) && typeof TEORI[id] === 'string') TEORI[id] = filtreraMd(TEORI[id]);
    }
  }

  // En övning med varianter: grundvarianten + den valda variantens fält.
  function valjOvning(u, prog) {
    prog = prog || VALT;
    if (!u || !u.varianter) return u;
    const v = (prog !== STANDARD && u.varianter[prog]) || {};
    const ut = Object.assign({}, u, v);
    delete ut.varianter;
    ut.question = MARKOR + ut.question;
    return ut;
  }

  function tillampaOvningar(OVNINGAR) {
    if (!OVNINGAR) return;
    for (const id of Object.keys(OVNINGAR)) {
      if (harVarianter(id) && Array.isArray(OVNINGAR[id])) {
        OVNINGAR[id] = OVNINGAR[id].map((u) => valjOvning(u));
      }
    }
  }

  // ── Programväxlarna ─────────────────────────────────────────────────
  function namn(id) {
    const p = PROGRAM.find((x) => x.id === id);
    return p ? p.namn : 'Inget program';
  }
  function byggSelect(kort) {
    const sel = document.createElement('select');
    sel.setAttribute('aria-label', 'Program som uppgifterna visas för');
    const opt = (id, text) => {
      const o = document.createElement('option');
      o.value = id; o.textContent = text;
      if (id === VALT) o.selected = true;
      sel.appendChild(o);
    };
    opt(STANDARD, 'Inget program');
    PROGRAM.forEach((p) => opt(p.id, kort ? p.kort : p.namn));
    sel.addEventListener('change', () => satt(sel.value));
    // Klick i växeln får inte stega presentationen eller pennlösningen.
    ['click', 'mousedown', 'pointerdown', 'keydown'].forEach((t) =>
      sel.addEventListener(t, (e) => e.stopPropagation()));
    return sel;
  }
  function fyll(root) {
    (root || document).querySelectorAll('.ma1a-programrad:empty').forEach((el) => {
      const lbl = document.createElement('label');
      const t = document.createElement('span');
      t.className = 'ma1a-programrad-text';
      t.textContent = 'Uppgifterna visas för:';
      lbl.appendChild(t);
      lbl.appendChild(byggSelect(false));
      el.appendChild(lbl);
      const p = document.createElement('p');
      p.className = 'ma1a-programrad-hjalp';
      p.textContent = 'Välj ditt program, så handlar exemplen och övningarna om ditt yrkesområde. Matematiken är densamma.';
      el.appendChild(p);
    });
    (root || document).querySelectorAll('.ma1a-variantval:empty').forEach((el) => {
      el.title = 'Uppgiften visas för ' + namn(VALT) + '. Byt program här.';
      el.appendChild(byggSelect(true));
    });
  }
  function injectCss() {
    if (document.getElementById('ma1a-program-css')) return;
    const s = document.createElement('style');
    s.id = 'ma1a-program-css';
    s.textContent = [
      '.ma1a-programrad{margin:0 0 22px;padding:12px 14px;border:1px solid var(--lab-rule,#d8cfbd);border-radius:8px;background:var(--lab-paper-2,#f3eee4)}',
      '.ma1a-programrad label{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;font-weight:600}',
      '.ma1a-programrad select{font:inherit;font-weight:500;padding:5px 8px;border:1px solid var(--lab-rule,#c9bfa9);border-radius:6px;background:#fff;max-width:100%}',
      '.ma1a-programrad-hjalp{margin:6px 0 0;font-size:.88em;opacity:.8}',
      '.ma1a-variantval{float:right;margin:0 0 6px 12px;font-weight:400;font-style:normal}',
      '.ma1a-variantval select{font:inherit;font-size:13px;font-weight:500;padding:2px 6px;border:1px solid var(--lab-rule,#c9bfa9);border-radius:12px;background:#fff;color:inherit;max-width:14em}',
      '@media (max-width:560px){.ma1a-variantval{float:none;display:block;margin:0 0 6px}}',
      '.hk-uppgift .ma1a-variantval,.np-penna-fraga .ma1a-variantval{display:none}',
      '@media print{.ma1a-variantval,.ma1a-programrad{display:none}}',
    ].join('\n');
    document.head.appendChild(s);
  }
  if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') {
    const start = () => {
      injectCss();
      fyll(document);
      new MutationObserver(() => fyll(document))
        .observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start);
  }

  return { PROGRAM, STANDARD, KURSER, harVarianter, valt: VALT, satt, namn, filtreraMd, tillampaTeori, valjOvning, tillampaOvningar };
})();
