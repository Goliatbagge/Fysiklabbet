// spolfigur.js: ritar spolar i SVG som EN sammanhängande tråd (skruvlinje).
//
// Regeln i CLAUDE.md ("Spolar: varven är EN sammanhängande tråd, med synlig
// in- och utgång", 2026-12-20): varven ska läsas som en tråd som går från varv
// till varv, och det ska synas om tråden går in/ut på spolens framsida eller
// baksida. Den här modulen används av figurgeneratorerna för teori, övningar
// och prov, så att alla spolar ritas på samma sätt.
//
//   const S = require('./.claude/spolfigur.js');
//   const sp = S.lodrat({ cx, y0, y1, n, rx, ry, sida });
//   svg = sp.bak + <kärnan> + sp.fram
//
// lodrat(): spole runt ett lodrätt ben, sedd snett ovanifrån. Framsidans
//   halvvarv är den nedre bågen. Tråden börjar i (cx + sida·rx, y0) och går
//   in på FRAMSIDAN; den slutar i (cx + sida·rx, y1) efter ett halvvarv på
//   BAKSIDAN. sida = −1: ändarna till vänster, +1: till höger.
// vagrat(): spole runt en vågrät axel, sedd från sidan. Framsidans halvvarv
//   går nedåt. Tråden börjar nedtill vid x0 och går in på BAKSIDAN; den slutar
//   nedtill vid x1 efter ett halvvarv på FRAMSIDAN.
//
// Hela skruvlinjen ritas först (i baksidans färg), sedan kärnan, sedan
// framsidans halvvarv ovanpå. Där framsida och baksida möts vid spolens kant
// ligger alltså tråden obruten, och varven ser inte ut som lösa korvar.

const STIL = {
  kant: '#5a2e12', fram: '#b5652a', bak: '#a87a55', bakKant: '#7a5234',
  bredd: 3.4, kantBredd: 5.4, bakBredd: 2.6, bakKantBredd: 4.2,
};

function f(v) { return Math.round(v * 10) / 10; }
function d(pts) { return pts.map((p, i) => (i ? 'L ' : 'M ') + f(p[0]) + ' ' + f(p[1])).join(' '); }
function streck(pts, farg, bredd, cap) {
  return `<path d="${d(pts)}" fill="none" stroke="${farg}" stroke-width="${bredd}" stroke-linecap="${cap || 'round'}" stroke-linejoin="round"/>`;
}

function bygg(pkt, n, framIntervall, stil) {
  const st = Object.assign({}, STIL, stil || {});
  const M = 32, T = 2 * Math.PI * n;
  const hel = [];
  for (let j = 0; j <= M * 2 * n; j++) hel.push(pkt(T * j / (M * 2 * n)));
  let bak = streck(hel, st.bakKant, st.bakKantBredd) + streck(hel, st.bak, st.bakBredd);
  let fram = '';
  for (let v = 0; v < n; v++) {
    const [a, b] = framIntervall(v);
    const pts = [];
    for (let j = 0; j <= M; j++) pts.push(pkt(a + (b - a) * j / M));
    fram += streck(pts, st.kant, st.kantBredd, 'butt') + streck(pts, st.fram, st.bredd, 'butt');
  }
  return { bak, fram, start: pkt(0), slut: pkt(T), st };
}

// Spole runt ett lodrätt ben.
function lodrat(o) {
  const { cx, y0, y1, n, rx, ry } = o, sida = o.sida || -1;
  const stig = (y1 - y0) / n;
  const pkt = (t) => [cx + sida * rx * Math.cos(t), y0 + ry * Math.sin(t) + stig * t / (2 * Math.PI)];
  // framsidan: t i (2πv, 2πv + π), där sin t > 0 (nedre bågen)
  return bygg(pkt, n, (v) => [2 * Math.PI * v, 2 * Math.PI * v + Math.PI], o.stil);
}

// Spole runt en vågrät axel (sedd från sidan). rx = hur mycket varven lutar
// i sidled (ellipsens halva bredd), ry = spolens radie.
function vagrat(o) {
  const { cy, x0, x1, n, rx, ry } = o;
  const stig = (x1 - x0) / n;
  // t = 0 nedtill; baksidan för t i (0, π), framsidan för t i (π, 2π)
  const pkt = (t) => [x0 + stig * t / (2 * Math.PI) - rx * Math.sin(t), cy + ry * Math.cos(t)];
  return bygg(pkt, n, (v) => [2 * Math.PI * v + Math.PI, 2 * Math.PI * (v + 1)], o.stil);
}

// Spole sedd rakt ovanifrån, axeln vågrät i bilden (x0 → x1), radien R.
// Ovansidans halvvarv går från norra kanten (överkant) till södra och syns
// fullt; undersidans skymtar genom spolen (baksidans stil). Tråden börjar vid
// södra kanten i x0 och går in på UNDERSIDAN; den slutar vid södra kanten i
// x1 efter ett halvvarv på OVANSIDAN. spegel: true ger lindning åt andra hållet.
function ovanifran(o) {
  const { cy, x0, x1, n, R } = o;
  const stig = (x1 - x0) / n;
  const pkt = (t) => {
    const u = t - Math.PI;                       // u = 0 vid norra kanten
    const x = x0 + stig * t / (2 * Math.PI);
    return [o.spegel ? x0 + x1 - x : x, cy - R * Math.cos(u)];
  };
  return bygg(pkt, n, (v) => [2 * Math.PI * v + Math.PI, 2 * Math.PI * (v + 1)], o.stil);
}

// Ledning i samma trådstil, genom en lista punkter (rundade hörn med Q).
function ledning(pts, stil, r) {
  const st = Object.assign({}, STIL, stil || {});
  r = r || 10;
  pts = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.01);
  let s = `M ${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
    const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by);
    const k1 = Math.min(r, l1 / 2) / l1, k2 = Math.min(r, l2 / 2) / l2;
    s += ` L ${f(bx - (bx - ax) * k1)} ${f(by - (by - ay) * k1)} Q ${f(bx)} ${f(by)} ${f(bx + (cx - bx) * k2)} ${f(by + (cy - by) * k2)}`;
  }
  const z = pts[pts.length - 1];
  s += ` L ${f(z[0])} ${f(z[1])}`;
  return `<path d="${s}" fill="none" stroke="${st.kant}" stroke-width="${st.kantBredd}" stroke-linecap="round" stroke-linejoin="round"/>` +
         `<path d="${s}" fill="none" stroke="${st.fram}" stroke-width="${st.bredd}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

module.exports = { lodrat, vagrat, ovanifran, ledning, STIL };
