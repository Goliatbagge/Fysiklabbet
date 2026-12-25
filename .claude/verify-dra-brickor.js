// Kontrollerar att brickorna som ska dras i repetitionsspelen
// (fysik-repetition.html) ALLTID syns, hur långt ner man än bläddrar.
//
// Felet som utlöste skriptet (2026-12-24): brickorna låg överst i stationen
// och rullade ur bild på mobilen, så att de nedersta meningarna inte gick att
// fylla i utan att bläddra fram och tillbaka.
//
// För varje station med brickor bläddras varje mål fram, och då ska
//   1. alla brickor synas helt i fönstret,
//   2. målet synas helt, utan att skymmas av brickhyllan.
//
// Kräver dev-servern och playwright-core i %TEMP%\pptr-test.
//   node .claude/verify-dra-brickor.js [paket-id …]     BAS=http://localhost:8011/
const { chromium } = require(process.env.TEMP + '/pptr-test/node_modules/playwright-core');
const BAS = process.env.BAS || 'http://localhost:8000/';
const VYER = [['mobil', 390, 744], ['liten mobil', 360, 640], ['liggande mobil', 844, 390], ['dator', 1290, 730]];
const bara = process.argv.slice(2);

(async () => {
    const b = await chromium.launch({ channel: 'chrome' });
    const p0 = await b.newPage();
    await p0.goto(BAS + 'fysik-repetition.html');
    const stationer = (await p0.evaluate(() => Object.entries(window.REPETITION)
        .flatMap(([id, p]) => p.stations.map((s, i) => [id, i + 1, s.type]))))
        .filter(s => !['blixt', 'ordna'].includes(s[2]) && (!bara.length || bara.includes(s[0])));
    const ko = stationer.slice();
    const fel = [];
    let mal = 0, hogst = 0;
    await Promise.all([1, 2, 3, 4, 5].map(async () => {
        const p = await b.newPage();
        for (let j; (j = ko.shift());) {
            await p.goto(BAS + `fysik-repetition.html?id=${j[0]}&station=${j[1]}`);
            await p.waitForSelector('[data-drop]');
            await p.evaluate(() => document.fonts.ready);
            for (const [namn, w, h] of VYER) {
                await p.setViewportSize({ width: w, height: h });
                const r = await p.evaluate(async () => {
                    const vanta = () => new Promise(s => requestAnimationFrame(() => requestAnimationFrame(s)));
                    await vanta();
                    const H = innerHeight, ut = [], el = [...document.querySelectorAll('[data-drop]')];
                    let hy = 0;
                    for (const m of el) {
                        const hylla = document.querySelector('.rep-hylla');
                        const hr = hylla ? hylla.getBoundingClientRect() : { height: 0, width: 0 };
                        const overst = hr.width > innerWidth * 0.6 ? hr.height : 0;
                        hy = Math.max(hy, overst / H);
                        const mr = m.getBoundingClientRect();
                        // Målet mitt i ytan under hyllan, som när eleven bläddrat fram det.
                        scrollBy(0, mr.top - (overst + Math.max(6, (H - overst - mr.height) / 2)));
                        await vanta();
                        // Hylla vid sidan (liggande mobil): bläddra tills den
                        // ligger fast, så länge målet fortfarande syns.
                        if (hylla && !overst) {
                            const ht = hylla.getBoundingClientRect().top;
                            if (ht > 0) { scrollBy(0, Math.min(ht, Math.max(0, m.getBoundingClientRect().top))); await vanta(); }
                        }
                        const q = m.getBoundingClientRect();
                        const br = [...document.querySelectorAll('.rep-stage button.rep-chip')].map(c => c.getBoundingClientRect());
                        const borta = br.filter(c => c.top < -1 || c.bottom > H + 1).length;
                        const skymd = br.some(c => c.left < q.right - 1 && c.right > q.left + 1 && c.top < q.bottom - 1 && c.bottom > q.top + 1);
                        if (borta) ut.push(m.dataset.drop + ': ' + borta + ' av ' + br.length + ' brickor utanför bild');
                        if (q.top < overst - 1 || q.bottom > H + 1 || skymd) ut.push(m.dataset.drop + ': målet syns inte helt');
                    }
                    return { ut, n: el.length, hy };
                });
                mal += r.n;
                hogst = Math.max(hogst, r.hy);
                if (r.ut.length) fel.push(`${j[0]} station ${j[1]} (${j[2]}), ${namn}: ${r.ut.length} fel, t.ex. ${r.ut[0]}, hylla ${Math.round(r.hy * 100)} %`);
            }
        }
    }));
    await b.close();
    fel.forEach(f => console.log('FEL ' + f));
    console.log(`${fel.length ? fel.length + ' fel' : 'OK'}: ${stationer.length} stationer, ${mal} mål bläddrade fram i ${VYER.length} skärmstorlekar. Högsta hyllan tar ${Math.round(hogst * 100)} % av höjden.`);
    process.exit(fel.length ? 1 : 0);
})();
