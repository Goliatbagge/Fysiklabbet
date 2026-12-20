// rita-spolar.js: ritar om spolarna i teorins och övningarnas figurer med
// .claude/spolfigur.js (en sammanhängande tråd, synlig in- och utgång).
// Kör: node .claude/rita-spolar.js [mål …]   (utan argument: alla mål)
// Varje mål ersätter spolens delar i en bestämd figur; övrigt lämnas orört.
const fs = require('fs');
const path = require('path');
const S = require('./spolfigur.js');
const ROT = path.join(__dirname, '..');

// Transformatorns principskiss: kärnan 130–350 × 58–218, benen i x = 146 och 334.
function transformator(o) {
  const p = S.lodrat({ cx: o.cxP, y0: o.p0, y1: o.p1, n: o.nP, rx: o.rx, ry: o.ry, sida: -1, stil: o.stil });
  const s = S.lodrat({ cx: o.cxS, y0: o.s0, y1: o.s1, n: o.nS, rx: o.rx, ry: o.ry, sida: 1, stil: o.stil });
  return { p, s };
}


// Märker spolens delar så att målet kan köras om (de tas bort innan nya ritas).
function tagga(svg) { return svg.replace(/<path /g, '<path class="spole" '); }
// Ersätter en svg (hittad via en unik textbit) i en fil med fn(svg).
function ersattSvg(rel, nyckel, fn) {
  const fil = path.join(ROT, rel);
  let t = fs.readFileSync(fil, 'utf8');
  const k = t.indexOf(nyckel);
  if (k < 0) throw new Error('hittar inte ' + nyckel);
  const a = t.lastIndexOf('<svg', k), b = t.indexOf('</svg>', k) + 6;
  t = t.slice(0, a) + fn(t.slice(a, b)) + t.slice(b);
  fs.writeFileSync(fil, t);
}

const MAL = {
  'ov-transformator-ab': () => {
    // data/ovningar.js, fy2-3.11: primärspole + sekundärspolarna A och B
    ersattSvg('data/ovningar.js', 'två sekundärspolar på samma järnkärna. Spole A har 60', (svg) => {
      svg = svg.replace(/<path class="spole"[^>]*\/>/g, '').replace(/<ellipse [^>]*stroke="#c87f3a"[^>]*\/>/g, '');
      const st = { bredd: 2.6, kantBredd: 4.4, bakBredd: 2, bakKantBredd: 3.4 };
      const P = S.lodrat({ cx: 163, y0: 60, y1: 160, n: 8, rx: 20, ry: 5, sida: -1, stil: st });
      const A = S.lodrat({ cx: 327, y0: 62, y1: 86, n: 3, rx: 20, ry: 4.5, sida: 1, stil: st });
      const B = S.lodrat({ cx: 327, y0: 130, y1: 154, n: 3, rx: 20, ry: 4.5, sida: 1, stil: st });
      // gamla svarta anslutningar ersätts av ledningar i trådens färg
      svg = svg.replace(/<line x1="141" y1="(62|157.4)"[^>]*\/>/g, '')
               .replace(/<line x1="60" y1="(62|124.7)"[^>]*\/>/g, '')
               .replace(/<polyline points="349,[^"]*"[^>]*\/>/g, '');
      const led = S.ledning([[60, 94.7], [60, P.start[1]], P.start], st, 8) +
                  S.ledning([P.slut, [60, P.slut[1]], [60, 124.7]], st, 8) +
                  S.ledning([A.start, [380, A.start[1]], [380, 44], [400, 44], [400, 61]], st, 6) +
                  S.ledning([A.slut, [380, A.slut[1]], [380, 104], [400, 104], [400, 87]], st, 6) +
                  S.ledning([B.start, [380, B.start[1]], [380, 116], [400, 116], [400, 128]], st, 6) +
                  S.ledning([B.slut, [380, B.slut[1]], [380, 170], [400, 170], [400, 158]], st, 6);
      const kI = svg.indexOf('<path d="M 150 30 L 340 30');
      const kS = svg.indexOf('/>', kI) + 2;
      const cI = svg.indexOf('<circle cx="60" cy="109.7"');
      return svg.slice(0, kI) + tagga(P.bak + A.bak + B.bak) + svg.slice(kI, kS) + tagga(P.fram + A.fram + B.fram + led) + svg.slice(kS, cI) + svg.slice(cI);
    });
  },
  'ov-mikrofon': () => {
    // data/ovningar.js, fy2-3.9: talspolen i en dynamisk mikrofon, sedd ovanifrån.
    // Varven ligger rakt ovanpå varandra och syns som en ring. Ledningarna går ut
    // åt vänster nedåt mellan fältpilarna: den ena fortsätter från det översta
    // varvet (ritas ovanpå ringen), den andra kommer fram under ringen från det
    // understa varvet (ringen täcker dess början).
    ersattSvg('data/ovningar.js', 'viewBox="0 0 300 200" width="420" height="280"', (svg) => {
      if (!svg.includes('text-anchor="start">spole</text>')) throw new Error('fel svg');
      const st = { bredd: 2.2, kantBredd: 3.6 };
      svg = svg.replace(/<path class="spole"[^>]*\/>/g, '').replace(/<circle class="spole"[^>]*\/>/g, '');
      const cx = 116, cy = 100, R = 54, ut = 101;
      const p = (a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
      const under = S.ledning([p(165, R - 2), p(165, ut)], st);
      const bage = [];
      for (let a = 128; a <= 150; a += 2) bage.push(p(a, R));
      const over = S.ledning(bage.concat([p(156, R + 6), p(156, ut)]), st, 6);
      // ringen får trådens mörka kant, så att ledningen syns ligga ovanpå den
      svg = svg.replace('<circle cx="116" cy="100" r="54" fill="none" stroke="#b86a1e" stroke-width="4"/>',
        '<circle class="spole" cx="116" cy="100" r="54" fill="none" stroke="#5a2e12" stroke-width="6.2"/><circle cx="116" cy="100" r="54" fill="none" stroke="#b86a1e" stroke-width="4"/>');
      const klamma = (a) => { const q = p(a, ut + 3); return `<circle class="spole" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2.8" fill="#f7f2e8" stroke="#1f2530" stroke-width="1.2"/>`; };
      const ringI = svg.indexOf('<circle class="spole" cx="116" cy="100" r="54"');
      const ringI2 = svg.indexOf('<circle cx="116" cy="100" r="54"');
      const ringS = svg.indexOf('/>', ringI2) + 2;
      return svg.slice(0, ringI) + tagga(under) + svg.slice(ringI, ringS) + tagga(over) + klamma(156) + klamma(165) + svg.slice(ringS);
    });
  },
  'ov-spole-vag': () => {
    // data/ovningar.js, fy2-3.5: rektangulär spole i en våg, sedd rakt framifrån.
    // Varven ritas som EN tråd som går varv efter varv (en rektangulär spiral),
    // med båda ändarna upptill som ledningar till anslutningarna.
    ersattSvg('data/ovningar.js', 'En rektangular spole hanger i en vag', (svg) => {
      const st = { bredd: 1.8, kantBredd: 3 };
      const n = 4, d = 5, x0 = 110, x1 = 190, y0 = 58, y1 = 170, xs = 132;
      const pts = [[xs, y0 - 16]];
      for (let k = 0; k < n; k++) {
        const a = k * d, b = (k + 1) * d;
        pts.push([xs + a, y0 + a], [x1 - a, y0 + a], [x1 - a, y1 - a], [x0 + a, y1 - a], [x0 + a, y0 + b], [xs + b, y0 + b]);
      }
      const e = pts[pts.length - 1];
      pts.push([e[0] + 12, e[1]], [e[0] + 12, y0 - 16]);
      svg = svg.replace(/<rect x="11[03]" y="(58|61)"[^>]*\/>/g, '').replace(/<path class="spole"[^>]*\/>/g, '').replace(/<circle class="spole"[^>]*\/>/g, '');
      const tI = svg.indexOf('<text x="198" y="100"');
      const klamma = (x) => `<circle class="spole" cx="${x}" cy="${y0 - 18}" r="2.6" fill="#f7f2e8" stroke="#0f1620" stroke-width="1.2"/>`;
      return svg.slice(0, tI) + tagga(S.ledning(pts, st, 3)) + klamma(xs) + klamma(e[0] + 12) + svg.slice(tI);
    });
  },
  'ov-ledare-i-spole': () => {
    // data/ovningar.js, fy2-3.3: rak ledare längs spolens axel, spolen från sidan
    ersattSvg('data/ovningar.js', 'En spole sedd fran sidan. En rak ledare gar langs spolens axel', (svg) => {
      const st = { bredd: 3.2, kantBredd: 5, bakBredd: 2.2, bakKantBredd: 3.6 };
      const sp = S.vagrat({ cy: 90, x0: 100, x1: 304, n: 13, rx: 3, ry: 38, stil: st });
      svg = svg.replace(/<line [^>]*stroke="#c87f3a"[^>]*\/>/g, '').replace(/<path class="spole"[^>]*\/>/g, '');
      const lI = svg.indexOf('<line x1="40" y1="90"');
      const tI = svg.indexOf('<text x="44" y="80"');
      const led = S.ledning([[70, sp.start[1]], sp.start], st) + S.ledning([sp.slut, [334, sp.slut[1]]], st);
      return svg.slice(0, lI) + tagga(sp.bak) + svg.slice(lI, tI) + tagga(sp.fram + led) + svg.slice(tI);
    });
  },
  'ov-kompass': () => {
    // data/ovningar.js, fy2-3.3: kompass inuti en lång spole, sedd ovanifrån
    ersattSvg('data/ovningar.js', 'En spole ovanifran med axeln i ost-vastlig', (svg) => {
      const tunn = { bredd: 2.4, kantBredd: 4, bakBredd: 1.6, bakKantBredd: 2.8 };
      const sp = S.ovanifran({ cy: 100, x0: 64, x1: 296, n: 16, R: 49.5, stil: tunn });
      svg = svg.replace('viewBox="50 44 330 132" width="448"', 'viewBox="26 44 354 132" width="480"');
      svg = svg.replace(/<line [^>]*stroke="#c87f3a"[^>]*\/>/g, '').replace(/<path class="spole"[^>]*\/>/g, '');
      const rI = svg.indexOf('<rect x="60" y="50"'), rS = svg.indexOf('/>', rI) + 2;
      const led = S.ledning([[32, sp.start[1]], sp.start], tunn) + S.ledning([sp.slut, [334, sp.slut[1]]], tunn);
      return svg.slice(0, rI) + tagga(sp.bak) + svg.slice(rI, rS) + tagga(sp.fram + led) + svg.slice(rS);
    });
  },
  'fy2-3.S': () => {
    const fil = path.join(ROT, 'data/teori/fy2-3.S.md');
    let md = fs.readFileSync(fil, 'utf8');
    const i0 = md.indexOf('<svg viewBox="6 32 452 222"');
    const i1 = md.indexOf('</svg>', i0) + 6;
    let svg = md.slice(i0, i1);
    const huvud = svg.slice(0, svg.indexOf('>') + 1);
    const karnaI = svg.indexOf('<path d="M 120 60 L 340 60');
    const karna = svg.slice(karnaI, svg.indexOf('/>', karnaI) + 2);
    let rest = svg.slice(svg.indexOf('/>', karnaI) + 2, -6);
    rest = rest.replace(/<polyline [^>]*\/>/g, '').replace(/<path d="M [^"]*"[^>]*class="spole"[^>]*\/>/g, '');
    rest = rest.replace(/<path d="M (?!38 130 Q)[^"]*"[^>]*\/>/g, '');
    rest = rest.replace(/<line x1="(117|343)" y1="(96|164)"[^>]*\/>/g, '')
               .replace(/<line x1="46" y1="(96|145)"[^>]*\/>/g, '');
    const { p, s } = transformator({ cxP: 133, cxS: 327, rx: 21, ry: 5, p0: 92, p1: 168, nP: 5, s0: 92, s1: 168, nS: 5 });
    const led = S.ledning([[46, 115], [46, 92], p.start]) +
                S.ledning([p.slut, [46, 168], [46, 145]]) +
                S.ledning([[413, 92], s.start]) +
                S.ledning([s.slut, [413, 168]]);
    const vagI = rest.indexOf('<circle cx="46"');
    rest = rest.slice(0, vagI) + led + rest.slice(vagI);
    // flödespilen och etiketterna ligger kvar; framsidorna läggs direkt efter kärnan
    svg = huvud + p.bak + s.bak + karna + p.fram + s.fram + rest + '</svg>';
    md = md.slice(0, i0) + svg + md.slice(i1);
    fs.writeFileSync(fil, md);
  },
  'fy2-3.11': () => {
    const fil = path.join(ROT, 'data/teori/fy2-3.11.md');
    let md = fs.readFileSync(fil, 'utf8');
    const i0 = md.indexOf('<svg viewBox="18 38 446 228"');
    const i1 = md.indexOf('</svg>', i0) + 6;
    let svg = md.slice(i0, i1);
    const karnaI = svg.indexOf('<path d="M 130 58 L 350 58');
    const karnaSlut = svg.indexOf('/>', karnaI) + 2;
    const fore = svg.slice(0, karnaI), karna = svg.slice(karnaI, karnaSlut);
    let efter = svg.slice(karnaSlut);
    // ta bort gamla spolar och ledningsbitar (alla paths utom källans våg)
    const defs = fore.slice(0, fore.indexOf('</defs>') + 7);
    efter = efter.replace(/<path d="M [^"]*"[^>]*\/>/g, (m) => m.includes('M 50 140 Q') ? m : '');
    efter = efter.replace(/<line x1="58" y1="(72|155)"[^>]*\/>/g, '');
    const { p, s } = transformator({ cxP: 146, cxS: 334, rx: 25, ry: 5, p0: 88, p1: 196, nP: 8, s0: 104, s1: 180, nS: 4 });
    // ledningarna: in upptill på framsidan, ut nedtill från baksidan
    const led = S.ledning([[58, 125], [58, 72], [p.start[0], 72], p.start]) +
                S.ledning([p.slut, [p.slut[0], 208], [58, 208], [58, 155]]) +
                S.ledning([[428, 88], [s.start[0], 88], s.start]) +
                S.ledning([s.slut, [s.slut[0], 192], [428, 192]]);
    svg = defs + p.bak + s.bak + karna + efter.replace('<text x="240" y="49"', p.fram + s.fram + led + '<text x="240" y="49"');
    md = md.slice(0, i0) + svg + md.slice(i1);
    fs.writeFileSync(fil, md);
  },
};

const val = process.argv.slice(2);
for (const k of (val.length ? val : Object.keys(MAL))) { MAL[k](); console.log('ritade om', k); }
