/* Breda displayformler på smal skärm (katalog.html och avsnitt.html).
 *
 * KaTeX ritar en displayformel som en enda rad. Ryms den inte i spalten bryts
 * original-LaTeX:n (ur KaTeX:s <annotation>) på ställen som är naturliga att
 * läsa, och formeln renderas om med en rad per led:
 *   1. vid \qquad, pilar (⟺, ⟹) och orden eller/och mellan två ekvationer,
 *      med ordet först på den nya raden,
 *   2. vid likhetstecknen (= och ≈), med tecknet först på varje ny rad,
 *   3. som 2, men med vänsterledet ensamt på första raden.
 * Räcker inget av dem skalas formeln ned, men aldrig under MINSTA_SKALA:
 * hellre sidoskroll i formelns egen ruta än oläslig text. Gränsen är låg med
 * flit: en formel som rullar ser hel ut fast den sista faktorn är dold
 * ("D(sin(kx)) = cos(kx) ·" utan k, ma4-2.5).
 *
 * Klassen .en-rad stänger av webbläsarens egen radbrytning. Utan den bröts
 * formeln mitt i en produkt, bråken på raderna krockade, och eftersom inget
 * längre stack ut kördes aldrig brytningen här (rättat 2026-12-22).
 * np.html har en egen variant av samma princip (fitNpDisplays). */
(function () {
  var MINSTA_SKALA = 0.55;
  var PIL = /^\\(?:Longleftrightarrow|Leftrightarrow|Longrightarrow|Rightarrow|iff|implies)(?![a-zA-Z])/;
  /* "x = 30° eller x = 150°": ordet med luften efter, så att det följer med raden */
  var ORD = /^\\text\{\s*(?:eller|och|ger|betyder att)\s*\}(?:\s|\\q?quad(?![a-zA-Z])|\\ )*/;

  /* Brytpunkter på toppnivå: aldrig inuti {…}, \left…\right eller en miljö
   * (ett insprutat "&=" där slår sönder den). */
  function brytpunkter(latex) {
    var ut = [], djup = 0, par = 0, env = 0, komma = false, i = 0;
    while (i < latex.length) {
      var ch = latex[i], topp = !djup && !par && !env;
      if (ch === '\\') {
        var m = /^[a-zA-Z]+/.exec(latex.slice(i + 1));
        if (!m) { i += 2; continue; }
        var n = m[0], slut = i + n.length + 1;
        if (n === 'left') par++;
        else if (n === 'right') par = Math.max(0, par - 1);
        else if (n === 'begin') env++;
        else if (n === 'end') env = Math.max(0, env - 1);
        else if (topp && n === 'qquad') ut.push({ typ: 'lucka', fran: i, till: slut });
        else if (topp && PIL.test(latex.slice(i))) ut.push({ typ: 'pil', fran: i, till: i });
        else if (topp && ORD.test(latex.slice(i))) {
          ut.push({ typ: 'pil', fran: i, till: i });
          i += ORD.exec(latex.slice(i))[0].length;
          continue;
        }
        else if (topp && n === 'approx') ut.push({ typ: 'lika', fran: i, till: slut, tecken: '\\approx' });
        i = slut;
        continue;
      }
      if (ch === '{') djup++;
      else if (ch === '}') djup--;
      else if (topp && ch === '=') ut.push({ typ: 'lika', fran: i, till: i + 1, tecken: '=' });
      else if (topp && ch === ',') komma = true;
      i++;
    }
    return { punkter: ut, komma: komma };
  }

  function rensa(s) {
    return s.replace(/^(?:\s|\\q?quad(?![a-zA-Z]))+|(?:\s|\\q?quad(?![a-zA-Z]))+$/g, '');
  }
  function delaVid(latex, typer) {
    var bitar = [], prev = 0;
    brytpunkter(latex).punkter.forEach(function (p) {
      if (typer.indexOf(p.typ) < 0) return;
      bitar.push(rensa(latex.slice(prev, p.fran)));
      prev = p.till;
    });
    bitar.push(rensa(latex.slice(prev)));
    return bitar.filter(Boolean);
  }
  /* "a = b = c" -> raderna "a &= b", "&= c" */
  function likhetsrader(latex, egenRad) {
    var b = brytpunkter(latex);
    var p = b.punkter.filter(function (q) { return q.typ === 'lika'; });
    /* par som "∠DAB = α, ∠CAB = 2α" blir obegripliga om de bryts vid = */
    if (b.komma || p.length < (egenRad ? 1 : 2)) return ['&' + latex];
    /* egenRad: vänsterledet ensamt överst, leden indragna under */
    if (egenRad) {
      return ['&' + rensa(latex.slice(0, p[0].fran))].concat(p.map(function (q, k) {
        return '&\\quad ' + q.tecken + ' ' +
          rensa(latex.slice(q.till, k + 1 < p.length ? p[k + 1].fran : latex.length));
      }));
    }
    return p.map(function (q, k) {
      var led = rensa(latex.slice(q.till, k + 1 < p.length ? p[k + 1].fran : latex.length));
      return (k ? '' : rensa(latex.slice(0, q.fran)) + ' ') + '&' + q.tecken + ' ' + led;
    });
  }
  function satt(rader) {
    return rader.length < 2 ? null
      : '\\begin{aligned}' + rader.join(' \\\\[7pt] ') + '\\end{aligned}';
  }
  function varianter(latex) {
    if (!latex || /\\tag\b/.test(latex)) return [];
    var delar = delaVid(latex, ['lucka', 'pil']);
    var alla = [], egna = [];
    delar.forEach(function (d) {
      alla = alla.concat(likhetsrader(d));
      egna = egna.concat(likhetsrader(d, true));
    });
    return [satt(delar.map(function (d) { return '&' + d; })), satt(alla), satt(egna)]
      .filter(function (v, i, a) { return v && a.indexOf(v) === i; });
  }

  function rita(latex) {
    var w = document.createElement('div');
    w.innerHTML = window.katex.renderToString(latex, { displayMode: true, throwOnError: false });
    var d = w.firstElementChild;
    return d && d.classList.contains('katex-display') ? d : null;
  }
  function bredd(d) {
    var k = d.querySelector('.katex');
    return k ? Math.max(d.scrollWidth, k.scrollWidth, k.offsetWidth) : d.scrollWidth;
  }
  function spiller(d) { return d.clientWidth > 0 && bredd(d) > d.clientWidth + 0.5; }

  function nollstall(d) {
    d.style.height = '';
    d.classList.remove('formel-rullar', 'formel-tat');
    var k = d.querySelector('.katex');
    if (k) { k.style.transform = ''; k.style.transformOrigin = ''; }
  }

  function skalaNed(d) {
    var k = d.querySelector('.katex');
    if (!k) return;
    d.classList.add('formel-tat');              /* utan indrag */
    if (!spiller(d)) return;
    var skala = d.clientWidth / bredd(d);
    if (skala < MINSTA_SKALA) { d.classList.add('formel-rullar'); return; }
    /* 'left top': formlerna är vänsterställda (padding-left på .katex), en
     * origin i mitten lämnar högerkanten utanför rutan efter skalning. */
    k.style.transformOrigin = 'left top';
    k.style.transform = 'scale(' + skala + ')';
    /* Höjden räknas på INNEHÅLLETS höjd, inte på .katex offsetHeight. KaTeX
     * ritar bråkens nämnare en bit under sin egen ruta (~0,3 em), och
     * .katex-display klipper i höjdled: "a" i g(x)/a kapades i ma3c-3.1
     * (2026-08-29). +1 px täcker avrundningen, och rutans egen padding
     * (--katex-luft-botten) läggs på när box-sizing är border-box.
     * Kontrolleras av .claude/verify-formelklipp.js. */
    var cs = getComputedStyle(d);
    var ram = cs.boxSizing === 'border-box'
      ? (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) : 0;
    var black = Math.max(k.offsetHeight, k.scrollHeight) + 1;
    d.style.height = Math.ceil(black * skala + ram) + 'px';
  }

  function passa(d) {
    /* En bruten formel byts tillbaka mot originalet, så att en bredare
     * skärm (vriden telefon, presentationsläget) får den hel. */
    if (d.dataset.formelOrig) {
      var hel = rita(d.dataset.formelOrig);
      if (hel) { d.replaceWith(hel); d = hel; }
    }
    d.classList.add('en-rad');
    nollstall(d);
    if (!spiller(d)) return;
    var ann = d.querySelector('annotation[encoding="application/x-tex"]');
    var latex = ann ? ann.textContent : '';
    var basta = d, bast = bredd(d);
    varianter(latex).some(function (v) {
      var ny = rita(v);
      if (!ny) return false;
      ny.dataset.formelOrig = latex;
      ny.classList.add('en-rad');
      d.replaceWith(ny); d = ny;
      if (bredd(ny) < bast) { basta = ny; bast = bredd(ny); }
      return !spiller(ny);
    });
    if (d !== basta) { d.replaceWith(basta); d = basta; }
    if (spiller(d)) skalaNed(d);
  }

  /* Dolda formler (textlösningen bakom "Med penna", hopfällda härledningar)
   * har ingen bredd att mäta mot. De anpassas första gången de visas. */
  var vakt = window.ResizeObserver ? new ResizeObserver(function (poster) {
    poster.forEach(function (p) {
      if (!p.target.clientWidth) return;
      vakt.unobserve(p.target);
      if (p.target.isConnected) passa(p.target);
    });
  }) : null;

  /* En formelrad med inline-matte (visualiseringarnas .lab-vis-formel):
   * samma brytningar som ovan, sedan mindre text, aldrig under 80 %.
   * Raden ska bestå av en enda formel; annat innehåll lämnas orört. */
  window.passaFormelrad = function (div) {
    if (!window.katex) return;
    var k = div.children.length === 1 && div.firstElementChild;
    if (!k || !k.classList.contains('katex') || !div.clientWidth) return;
    var ann = k.querySelector('annotation[encoding="application/x-tex"]');
    var latex = k.dataset.formelOrig || (ann ? ann.textContent : '');
    if (!latex) return;
    function ritaRad(l) {
      window.katex.render(l, div, { throwOnError: false, displayMode: false });
      if (l !== latex) div.firstElementChild.dataset.formelOrig = latex;
    }
    function forBred() { return div.scrollWidth > div.clientWidth + 1; }
    if (k.dataset.formelOrig) ritaRad(latex);
    if (div.dataset.visKrympt) { div.style.fontSize = ''; delete div.dataset.visKrympt; }
    if (!forBred()) return;
    /* Ryms ingen variant används den första av de smalaste: en brytning som
     * inte gör raden smalare delar bara formeln i onödan. */
    var basta = latex, bast = div.scrollWidth;
    var ryms = varianter(latex).some(function (v) {
      ritaRad(v);
      if (div.scrollWidth < bast - 1) { basta = v; bast = div.scrollWidth; }
      return !forBred();
    });
    if (!ryms) {
      ritaRad(basta);
      var px = parseFloat(getComputedStyle(div).fontSize);
      div.style.fontSize = px * Math.max(0.8, div.clientWidth / div.scrollWidth * 0.98) + 'px';
      div.dataset.visKrympt = '1';
    }
  };

  /* Formler i löptext är nowrap (styles-laborans.css) och flyttas hela till
   * nästa rad. Är formeln bredare än hela spalten sticker den ut och huggs av
   * till höger, så att slutet av räkningen försvinner ("= f(x)" i ma3c-5.1,
   * övning 9, rättat 2026-12-23). Bara sådana formler får klassen .bred-inline
   * och bryts då efter likhetstecknen. Först om ett led ändå är för brett får
   * det brytas vid + och −. Körs av sig självt för allt som ritas på sidan. */
  var klara = new WeakSet();
  function spalt(k) {
    var e = k.parentElement;
    while (e && /^(inline|contents)/.test(getComputedStyle(e).display)) e = e.parentElement;
    if (!e) return 0;
    var cs = getComputedStyle(e);
    return e.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
  }
  function delaLed(html) {
    if (html.querySelector('.inline-led')) return;
    var led = null;
    Array.prototype.slice.call(html.querySelectorAll('.base')).forEach(function (b) {
      if (b.parentElement !== html) return;
      if (!led) {
        led = document.createElement('span');
        led.className = 'inline-led';
        html.insertBefore(led, b);
      }
      led.appendChild(b);
      if (Array.prototype.some.call(b.children, function (c) { return c.classList.contains('mrel'); })) led = null;
    });
  }
  function passaInline() {
    var breda = [];
    document.querySelectorAll('.katex').forEach(function (k) {
      if (klara.has(k) || !k.getClientRects().length) return;
      klara.add(k);
      if (k.closest('.katex-display, table, svg, .lab-vis-formel')) return;
      var html = k.querySelector('.katex-html');
      if (!html) return;
      var max = spalt(k);
      if (max > 0 && html.getBoundingClientRect().width > max + 1) breda.push([k, html, max]);
    });
    breda.forEach(function (x) {
      delaLed(x[1]);
      x[1].querySelectorAll('.inline-led').forEach(function (l) {
        l.classList.toggle('far-brytas', l.getBoundingClientRect().width > x[2] + 1);
      });
      x[0].classList.add('bred-inline');
    });
  }
  /* Tabeller som är bredare än spalten går att dra i sidled, men det syns
   * knappt: i ma3b-2.2 stod "= 1" kvar av "= 10" på mobilen, så att eleven
   * läste ett fel värde (rättat 2026-12-23). En sådan tabell görs smalare i
   * tre steg: tätare celler, sedan bryts uträkningarna före likhetstecknet
   * (bredaste kolumnen först), sedan mindre text, aldrig under 82 %. Ryms den
   * ändå inte ser den ut som förut och går att dra i. Tabeller i ::: stegvis bryts inte,
   * eftersom formlerna där tänds en i taget.
   * Mäts av .claude/verify-tabeller-mobil.js. */
  function passaTabell(ruta) {
    var tab = ruta.querySelector('table');
    if (!tab) return;
    ruta.classList.remove('tabell-tat', 'tabell-tatast');
    tab.style.fontSize = '';
    tab.querySelectorAll('.katex[data-formel-orig]').forEach(function (k) {
      ritaCell(k, k.dataset.formelOrig, null);
    });
    var cs = getComputedStyle(ruta);
    var max = ruta.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    function forBred() { return max > 0 && tab.getBoundingClientRect().width > max + 0.5; }
    if (!forBred()) return;
    ruta.classList.add('tabell-tat');
    if (!forBred()) return;
    if (!ruta.closest('.lab-stegvis') && tab.rows.length) {
      var kolumner = Array.prototype.map.call(tab.rows[0].cells, function (c, i) {
        return { i: i, bredd: c.offsetWidth };
      }).sort(function (a, b) { return b.bredd - a.bredd; });
      kolumner.some(function (kol) {
        Array.prototype.slice.call(tab.rows, 1).forEach(function (rad) {
          var cell = rad.cells[kol.i];
          if (!cell) return;
          cell.querySelectorAll('.katex').forEach(function (k) {
            var ann = k.querySelector('annotation[encoding="application/x-tex"]');
            var latex = ann ? ann.textContent : '';
            var ny = satt(likhetsrader(latex, true).map(function (r) { return r.replace('&\\quad ', '&'); }));
            if (ny) ritaCell(k, ny, latex);
          });
        });
        return !forBred();
      });
    }
    if (!forBred()) return;
    var px = parseFloat(getComputedStyle(tab).fontSize);
    function krymp() {
      tab.style.fontSize = '';
      tab.style.fontSize = px * Math.max(0.82, max / tab.getBoundingClientRect().width * 0.98) + 'px';
    }
    krymp();
    if (!forBred()) return;
    ruta.classList.add('tabell-tatast');
    krymp();
    if (!forBred()) return;
    ruta.classList.remove('tabell-tat', 'tabell-tatast');
    tab.style.fontSize = '';
  }
  function ritaCell(k, latex, orig) {
    var w = document.createElement('span');
    window.katex.render(latex.replace(/\\\\\[7pt\]/g, '\\\\[2pt]'), w, { throwOnError: false });
    var ny = w.firstElementChild;
    if (!ny) return;
    if (orig) ny.dataset.formelOrig = orig;
    k.replaceWith(ny);
  }
  function passaTabeller() {
    if (!window.katex) return;
    document.querySelectorAll('.lab-tabell').forEach(function (r) {
      if (klara.has(r) || !r.clientWidth) return;
      klara.add(r);
      passaTabell(r);
    });
  }
  if (window.WeakSet && window.MutationObserver) {
    var vantar = 0;
    var snart = function () {
      if (!vantar) vantar = setTimeout(function () { vantar = 0; passaInline(); passaTabeller(); }, 120);
    };
    var senast = window.innerWidth;
    document.addEventListener('DOMContentLoaded', function () {
      new MutationObserver(snart).observe(document.body, { childList: true, subtree: true });
      /* En formel som visas först vid ett klick (flik, dropdown) ändrar bara
       * klass eller open, inte innehåll. */
      ['click', 'toggle', 'keyup', 'fullscreenchange'].forEach(function (h) {
        document.addEventListener(h, snart, true);
      });
      window.addEventListener('resize', function () {
        klara = new WeakSet();
        if (window.innerWidth !== senast) {
          senast = window.innerWidth;
          document.querySelectorAll('.bred-inline').forEach(function (k) { k.classList.remove('bred-inline'); });
        }
        snart();
      });
      snart();
    });
  }

  window.fitMathDisplays = function (root) {
    if (!root || !window.katex) return;
    Array.prototype.slice.call(root.querySelectorAll('.katex-display')).forEach(function (d) {
      if (d.clientWidth) passa(d);
      else if (vakt) vakt.observe(d);
    });
  };
})();
