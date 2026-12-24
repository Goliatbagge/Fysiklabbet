/* vis-smal.js: visualiseringarna (data/visualiseringar/) på smal skärm.
 *
 * Scenerna är ritade i en 560 bred ruta. På en telefon krymps den till drygt
 * halva bredden, och texten blev då 3–6 px hög. Här görs två saker så länge
 * värden är smalare än SMAL:
 *
 *   1. Formelraderna (.lab-vis-formel) bryts vid likhetstecknen och krymps
 *      lite när de inte ryms (window.passaFormelrad i formelpassning.js).
 *      Gäller alla visualiseringar, också på bred skärm.
 *   2. Texten i svg-scenen förstoras till minst MINST px på skärmen. Gäller
 *      bara kort med klassen "vis-stortext": större text kan krocka, så varje
 *      visualisering ska granskas i skärmdump innan den får klassen.
 *      Texten växer kring sin mittlinje (dy), så att den ligger kvar mitt för
 *      det den hör till. Ett tal i en skala som skulle nudda grannen göms:
 *      märk texterna i skalan med data-skala="<namn>". Axelns namn får samma
 *      märke och data-forst, så göms talet och inte namnet.
 *      Texter med data-fast lämnas orörda.
 *
 * katalog.html anropar FYSIKVISSMAL.koppla(värden) och får en funktion som
 * kopplar bort bevakningen. En modul som behöver veta förstoringen (för
 * avstånd mellan pil och etikett) läser FYSIKVISSMAL.faktor(svg, storlek). */
(function () {
  'use strict';
  var SMAL = 440, MINST = 12;

  function skala(svg) {
    var vb = svg.viewBox && svg.viewBox.baseVal, w = svg.getBoundingClientRect().width;
    return vb && vb.width && w ? w / vb.width : 1;
  }
  function arSmal(el) {
    var h = el.closest('.lab-vis-host');
    return !!h && h.clientWidth > 0 && h.clientWidth < SMAL;
  }
  /* hur många gånger större en text i storleken fs ritas (1 på bred skärm) */
  function faktor(svg, fs) {
    if (!svg.isConnected || !arSmal(svg)) return 1;
    return Math.max(1, MINST / (skala(svg) * (fs || 11)));
  }

  function egen(el) { return parseFloat(el.getAttribute('font-size')) || 0; }
  function aterstall(t) {
    if (!t.__visSmal) return;
    t.__visSmal = false;
    t.style.fontSize = '';
    t.removeAttribute('dy');
    [].forEach.call(t.querySelectorAll('tspan'), function (s) { s.style.fontSize = ''; });
  }
  function storText(svg) {
    var s = skala(svg), skalor = {};
    [].forEach.call(svg.querySelectorAll('text'), function (t) {
      if (t.hasAttribute('data-fast')) return;
      if (t.hasAttribute('dy') && !t.__visSmal) return;       /* modulens eget dy */
      var fs = egen(t) || 15, ny = Math.max(fs, MINST / s);
      t.__visSmal = true;
      t.style.fontSize = ny + 'px';
      t.setAttribute('dy', (0.35 * (ny - fs)).toFixed(2));
      [].forEach.call(t.querySelectorAll('tspan'), function (u) {
        var f = egen(u);
        if (f) u.style.fontSize = f * ny / fs + 'px';
      });
      var n = t.getAttribute('data-skala');
      if (n) { t.style.display = ''; (skalor[n] = skalor[n] || []).push(t); }
    });
    Object.keys(skalor).forEach(function (n) {
      var satta = [];
      skalor[n].sort(function (a, b) { return b.hasAttribute('data-forst') - a.hasAttribute('data-forst'); });
      skalor[n].forEach(function (t) {
        var r = t.getBoundingClientRect(), S = svg.getBoundingClientRect();
        if (r.right > S.right + 1 || r.left < S.left - 1) { t.style.display = 'none'; return; }
        if (satta.some(function (q) {
          return r.left < q.right + 4 && r.right > q.left - 4 && r.top < q.bottom - 2 && r.bottom > q.top + 2;
        })) t.style.display = 'none';
        else satta.push(r);
      });
    });
  }

  function koppla(host) {
    var obs;
    function passa() {
      var smal = host.clientWidth > 0 && host.clientWidth < SMAL;
      if (window.passaFormelrad) {
        [].forEach.call(host.querySelectorAll('.lab-vis-formel'), function (d) { window.passaFormelrad(d); });
      }
      [].forEach.call(host.querySelectorAll('.vis-stortext svg'), function (svg) {
        if (svg.closest('button') || !svg.getBoundingClientRect().width) return;
        if (smal) storText(svg);
        else [].forEach.call(svg.querySelectorAll('text'), function (t) {
          aterstall(t);
          if (t.hasAttribute('data-skala')) t.style.display = '';
        });
      });
      if (obs) obs.takeRecords();                      /* de egna ändringarna */
    }
    obs = new MutationObserver(passa);
    obs.observe(host, { childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ['font-size', 'viewBox', 'hidden'] });
    var ro = window.ResizeObserver ? new ResizeObserver(passa) : null;
    if (ro) ro.observe(host);
    /* bredderna ändras när KaTeX-teckensnitten kommit */
    function typsnitt() { if (obs) passa(); }
    var dft = document.fonts && document.fonts.addEventListener ? document.fonts : null;
    if (dft) { dft.ready.then(typsnitt); dft.addEventListener('loadingdone', typsnitt); }
    passa();
    return function () { obs.disconnect(); obs = null; if (ro) ro.disconnect(); if (dft) dft.removeEventListener('loadingdone', typsnitt); };
  }

  window.FYSIKVISSMAL = { koppla: koppla, faktor: faktor, arSmal: arSmal };
})();
