/* PBM BREAKS — New Year.
   Hand-drawn props in the same style as the other seasons, little fireworks
   popping in the background, and a countdown to midnight. Midnight is
   counted in Mike's own clock (Central) by default; viewers can flip it to
   Eastern, Mountain, Pacific or their own time.

   The last ten seconds take over the screen, and at zero the whole site
   fills with fireworks for three minutes.

   Preview it any day: add ?nytest to the address. The countdown then
   starts fifteen seconds before midnight. */

// The year we are counting towards: next year in December, this year after.
const NY_YEAR = (() => { const d = new Date(); return d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear(); })();

/* A cartoon firework in one of four shapes. */
function nyBurstSvg(kind, c1, c2) {
    const P = (a, r) => [(50 + Math.cos(a) * r).toFixed(1), (50 + Math.sin(a) * r).toFixed(1)];
    let g = '';
    if (kind === 'spokes') {
        for (let i = 0; i < 12; i++) {
            const a = i * Math.PI / 6, c = i % 2 ? c2 : c1;
            const [x1, y1] = P(a, 13), [x2, y2] = P(a, 37), [x3, y3] = P(a, 45);
            g += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="${x3}" cy="${y3}" r="3.6" fill="${c}"/>`;
        }
    } else if (kind === 'peony') {
        for (let i = 0; i < 16; i++) {
            const a = i * Math.PI / 8, [x, y] = P(a, 42), [x2, y2] = P(a + Math.PI / 16, 27);
            g += `<circle cx="${x}" cy="${y}" r="4.2" fill="${c1}"/><circle cx="${x2}" cy="${y2}" r="3.2" fill="${c2}"/>`;
        }
        for (let i = 0; i < 8; i++) { const [x, y] = P(i * Math.PI / 4, 13); g += `<circle cx="${x}" cy="${y}" r="2.4" fill="#fff6c4"/>`; }
    } else if (kind === 'stars') {
        const star = (x, y, r, c) => `<path d="M${x} ${y - r}l${r * .3} ${r * .7} ${r * .7} ${r * .3} -${r * .7} ${r * .3} -${r * .3} ${r * .7} -${r * .3} -${r * .7} -${r * .7} -${r * .3} ${r * .7} -${r * .3}z" fill="${c}"/>`;
        for (let i = 0; i < 10; i++) {
            const a = i * Math.PI / 5, c = i % 2 ? c2 : c1;
            const [x1, y1] = P(a, 12), [x2, y2] = P(a, 33), [x3, y3] = P(a, 41);
            g += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="2 5"/>` + star(+x3, +y3, 7, c);
        }
    } else {  // willow: golden arcs drooping down
        for (let i = 0; i < 11; i++) {
            const a = -Math.PI + i * Math.PI / 10, [x1, y1] = P(a, 8), [x2, y2] = P(a, 34);
            const ex = (+x2 + Math.cos(a) * 6).toFixed(1), ey = (+y2 + 22).toFixed(1);
            g += `<path d="M${x1} ${y1}Q${x2} ${y2} ${ex} ${ey}" stroke="${i % 3 ? c1 : c2}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="2.6" fill="${c1}"/>`;
        }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">${g}<circle cx="50" cy="50" r="5.5" fill="#fff6c4"/></svg>`;
}

const NY_PROPS = {
    // A gold wire with stars, sequins and curly streamers. The wire leaves
    // each edge at the same height, so the tile repeats as one string.
    garland: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="96" viewBox="0 0 200 96">
        <path d="M0 8 Q100 44 200 8" stroke="#c99a2e" stroke-width="3" fill="none"/>
        <path d="M24 15 q6 10 -2 18 q-8 8 0 16 q8 8 0 16" stroke="#ff5ca8" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M52 22 L52 32" stroke="#c99a2e" stroke-width="2"/>
        <path d="M52 32 l4 9 10 1 -8 6 3 10 -9-5 -9 5 3-10 -8-6 10-1z" fill="#ffd166" stroke="#fff1b8" stroke-width="1.5"/>
        <path d="M84 27 L84 36" stroke="#c99a2e" stroke-width="2"/>
        <circle cx="84" cy="46" r="10" fill="#b48cff" stroke="#e7d9ff" stroke-width="2"/><circle cx="80" cy="42" r="3" fill="#fff" opacity=".7"/>
        <path d="M116 27 q-7 10 1 18 q8 8 0 16 q-8 8 0 16" stroke="#2ec6ff" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M148 22 L148 32" stroke="#c99a2e" stroke-width="2"/>
        <path d="M148 32 l4 9 10 1 -8 6 3 10 -9-5 -9 5 3-10 -8-6 10-1z" fill="#eef0ff" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M178 15 L178 24" stroke="#c99a2e" stroke-width="2"/>
        <path d="M172 24h12l-2 6h-8z M174 30h8l1 22h-10z" fill="#ffd166"/><path d="M175 34v16M178 34v18M181 34v16" stroke="#c99a2e" stroke-width="1"/></svg>`,

    // A mirror ball on a string, with glints that twinkle.
    disco: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 210">
        <path d="M60 0V70" stroke="#c99a2e" stroke-width="3"/>
        <rect x="52" y="66" width="16" height="10" rx="2" fill="#c99a2e"/>
        <defs><clipPath id="ny-disco-clip"><circle cx="60" cy="132" r="52"/></clipPath></defs>
        <circle cx="60" cy="132" r="52" fill="#8a86b8"/>
        <g clip-path="url(#ny-disco-clip)">
            <g fill="#d9d6f5"><rect x="8" y="80" width="13" height="13"/><rect x="34" y="80" width="13" height="13"/><rect x="60" y="93" width="13" height="13"/><rect x="21" y="106" width="13" height="13"/><rect x="47" y="119" width="13" height="13"/><rect x="86" y="106" width="13" height="13"/><rect x="8" y="132" width="13" height="13"/><rect x="73" y="132" width="13" height="13"/><rect x="34" y="158" width="13" height="13"/><rect x="99" y="145" width="13" height="13"/><rect x="60" y="171" width="13" height="13"/></g>
            <g fill="#fff"><rect x="21" y="93" width="13" height="13"/><rect x="47" y="93" width="13" height="13" opacity=".9"/><rect x="34" y="106" width="13" height="13" opacity=".8"/></g>
            <g fill="#ffd166" opacity=".8"><rect x="73" y="80" width="13" height="13"/><rect x="99" y="119" width="13" height="13"/><rect x="21" y="158" width="13" height="13"/></g>
            <g fill="#ff8fcf" opacity=".7"><rect x="86" y="158" width="13" height="13"/><rect x="8" y="106" width="13" height="13"/></g>
            <g stroke="#4a4672" stroke-width="1.6"><path d="M0 80h120M0 93h120M0 106h120M0 119h120M0 132h120M0 145h120M0 158h120M0 171h120M0 184h120M8 70v130M21 70v130M34 70v130M47 70v130M60 70v130M73 70v130M86 70v130M99 70v130M112 70v130"/></g>
        </g>
        <circle cx="60" cy="132" r="52" fill="none" stroke="#e7e4ff" stroke-width="3"/>
        <g class="ny-glint" fill="#fff"><path d="M36 92l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g>
        <g class="ny-glint ny-glint-b" fill="#fff"><path d="M84 150l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z"/></g>
        <g class="ny-glint ny-glint-c" fill="#fff6c4"><path d="M98 96l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g></svg>`,

    // Party hats, a noisemaker and a gift at the foot of the window.
    partyset: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 150">
        <rect x="118" y="78" width="78" height="66" rx="6" fill="#b48cff"/>
        <rect x="150" y="78" width="14" height="66" fill="#ffd166"/>
        <rect x="118" y="100" width="78" height="12" fill="#ffd166"/>
        <path d="M157 78 C140 78 130 64 139 56 C150 48 157 66 157 78z" fill="#ffd166"/>
        <path d="M157 78 C174 78 184 64 175 56 C164 48 157 66 157 78z" fill="#ffd166"/>
        <path d="M48 20 L84 140 L12 140z" fill="#ff5ca8" stroke="#ffc2e0" stroke-width="3"/>
        <path d="M30 80 L66 80 M22 110 L74 110" stroke="#ffd166" stroke-width="6"/>
        <circle cx="48" cy="16" r="11" fill="#ffd166"/>
        <path d="M84 52 L112 140 L58 140z" fill="#2ec6ff" stroke="#bdeeff" stroke-width="3" transform="rotate(14 85 96)"/>
        <circle cx="74" cy="48" r="8" fill="#fff6fb" transform="rotate(14 85 96)"/>
        <path d="M100 30 q20 -6 28 6 q8 12 24 4" stroke="#ffd166" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M86 26 L104 34 L100 22z" fill="#ff5ca8"/></svg>`,

    // Two champagne flutes clinking, with a little spark where they touch.
    flutes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 170">
        <g fill="#ffd166" stroke="#fff1b8" stroke-width="3">
        <path d="M46 34 L82 30 L78 92 Q74 108 62 110 Q48 110 44 94z" transform="rotate(-14 62 70)" opacity=".95"/>
        <path d="M98 30 L134 34 L136 94 Q132 110 118 110 Q106 108 102 92z" transform="rotate(14 118 70)" opacity=".95"/></g>
        <g fill="#ffffff" opacity=".8"><circle cx="58" cy="72" r="3"/><circle cx="66" cy="56" r="2.5"/><circle cx="118" cy="64" r="3"/><circle cx="112" cy="80" r="2.5"/></g>
        <g stroke="#e8e8f6" stroke-width="5" stroke-linecap="round"><path d="M70 110 L76 150 M58 152 L92 150"/><path d="M110 110 L104 150 M88 150 L122 152"/></g>
        <g fill="#fff6c4"><path d="M90 8 l3 8 8 3 -8 3 -3 8 -3-8 -8-3 8-3z"/><circle cx="70" cy="14" r="2.5"/><circle cx="112" cy="16" r="2.5"/></g></svg>`,

    // A party popper firing streamers and confetti up and inwards.
    popper: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M14 112 L40 50 L72 82z" fill="#ff5ca8" stroke="#ffc2e0" stroke-width="3" stroke-linejoin="round"/>
        <path d="M27 82 L54 66 M20 98 L62 76" stroke="#ffd166" stroke-width="5"/>
        <path d="M56 64 q10-22 30-18 q18 4 22-14" stroke="#ffd166" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M60 70 q22-6 30 8 q8 14 26 6" stroke="#2ec6ff" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M52 58 q-4-22 12-32" stroke="#b48cff" stroke-width="4" fill="none" stroke-linecap="round"/>
        <g><rect x="80" y="20" width="7" height="12" rx="2" fill="#ffd166" transform="rotate(30 83 26)"/><rect x="100" y="52" width="7" height="12" rx="2" fill="#ff5ca8" transform="rotate(-25 103 58)"/><circle cx="70" cy="14" r="4" fill="#2ec6ff"/><circle cx="108" cy="30" r="3.5" fill="#fff"/><rect x="62" y="34" width="6" height="10" rx="2" fill="#b48cff" transform="rotate(50 65 39)"/></g></svg>`
};
// Older callers still ask for NY_PROPS.burst(colour, colour).
NY_PROPS.burst = (c1, c2) => nyBurstSvg('spokes', c1, c2);

(() => {
    'use strict';
    const ZONES = [
        { id: 'America/New_York', short: 'ET', name: 'Eastern' },
        { id: 'America/Chicago', short: 'CT', name: 'Central', mike: true },
        { id: 'America/Denver', short: 'MT', name: 'Mountain' },
        { id: 'America/Los_Angeles', short: 'PT', name: 'Pacific' }
    ];
    const FINALE_MS = 3 * 60 * 1000;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const params = new URLSearchParams(location.search);
    const TEST = params.has('nytest');
    let zone = 'America/Chicago', box = null, timer = null, sky = null, overlay = null, clockOffset = 0;
    let finaleKey = '';

    const now = () => Date.now() + clockOffset;
    function ownZone() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } }
    function zoneList() {
        const own = ownZone();
        const list = ZONES.slice();
        if (own && !list.some(z => z.id === own)) list.push({ id: own, short: 'You', name: 'your time', own: true });
        return list;
    }
    // Wall-clock parts of an instant in a time zone.
    function partsIn(ms, tz) {
        const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
        const o = {};
        f.formatToParts(new Date(ms)).forEach(p => { if (p.type !== 'literal') o[p.type] = parseInt(p.value, 10); });
        return o;
    }
    // The UTC instant of a wall-clock time in a zone (two passes settle DST).
    function zonedToUtc(y, mo, d, h, mi, tz) {
        let guess = Date.UTC(y, mo - 1, d, h, mi);
        for (let i = 0; i < 2; i++) {
            const p = partsIn(guess, tz);
            guess += Date.UTC(y, mo - 1, d, h, mi) - Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
        }
        return guess;
    }
    function state(t) {
        const p = partsIn(t, zone);
        // For the first half of January the year has already turned.
        if (p.month === 1 && p.day <= 15) {
            const since = t - zonedToUtc(p.year, 1, 1, 0, 0, zone);
            return { done: true, year: p.year, firstDay: p.day === 1, since };
        }
        return { done: false, year: p.year + 1, left: Math.max(0, zonedToUtc(p.year + 1, 1, 1, 0, 0, zone) - t) };
    }
    const pad = n => String(n).padStart(2, '0');

    /* ---------- little fireworks in the background ---------- */
    const SKY = [
        // desktop x%, y% · phone x%, y% (null: desktop only) · shape · colours · seconds per cycle · offset
        [13, 50, 14, 50, 'peony', '#ffd166', '#ff5ca8', 9, 0.4],
        [88, 47, 86, 47, 'spokes', '#b48cff', '#ffffff', 11, 2.6],
        [24, 40, 50, 15, 'stars', '#2ec6ff', '#ffd166', 10, 5.2],
        [77, 38, 12, 14, 'willow', '#ffd166', '#fff3c4', 12, 7.4],
        [4, 78, 88, 16, 'peony', '#ff5ca8', '#ffd166', 9.5, 3.8],
        [96, 72, null, null, 'stars', '#ffd166', '#b48cff', 13, 9.1],
        [33, 8, null, null, 'spokes', '#2ec6ff', '#ffffff', 10.5, 6.3],
        [67, 9, null, null, 'willow', '#ff8fcf', '#ffd166', 12.5, 1.5]
    ];
    function buildSky() {
        if (sky && sky.isConnected) return;
        sky = document.createElement('div');
        sky.id = 'ny-sky';
        sky.setAttribute('aria-hidden', 'true');
        sky.innerHTML = SKY.map(([x, y, mx, my, kind, c1, c2, dur, delay]) =>
            `<div class="ny-fw${mx === null ? ' ny-fw-desk' : ''}" style="--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%;--dur:${dur}s;--delay:-${delay}s"><i class="ny-rocket" style="background:${c1};color:${c1}"></i><span class="ny-pop">${nyBurstSvg(kind, c1, c2)}</span></div>`).join('');
        document.body.insertBefore(sky, document.body.firstChild);
    }
    function removeSky() { if (sky) { sky.remove(); sky = null; } }

    /* ---------- the countdown ---------- */
    function build() {
        const header = document.querySelector('header');
        if (!header) return null;
        const el = document.createElement('section');
        el.className = 'ny-countdown';
        el.setAttribute('aria-label', 'Countdown to the New Year');
        el.innerHTML = `
            <span class="ny-popper ny-popper-l" aria-hidden="true">${NY_PROPS.popper}</span>
            <span class="ny-popper ny-popper-r" aria-hidden="true">${NY_PROPS.popper}</span>
            <p class="ny-title">Countdown to <span class="ny-year"></span></p>
            <div class="ny-clock" role="timer" aria-live="off">
                <div class="ny-unit"><span class="ny-num" data-u="d">00</span><span class="ny-lab">Days</span></div>
                <div class="ny-unit"><span class="ny-num" data-u="h">00</span><span class="ny-lab">Hours</span></div>
                <div class="ny-unit"><span class="ny-num" data-u="m">00</span><span class="ny-lab">Min</span></div>
                <div class="ny-unit"><span class="ny-num" data-u="s">00</span><span class="ny-lab">Sec</span></div>
            </div>
            <p class="ny-final" aria-hidden="true"></p>
            <p class="ny-happy"></p>
            <p class="ny-note"></p>
            <div class="ny-zones" role="group" aria-label="Choose a time zone">${zoneList().map(z =>
                `<button type="button" class="ny-zone" data-zone="${z.id}" aria-pressed="false" title="${z.own ? 'Your time zone' : z.name + ' Time'}">${z.short}${z.mike ? ' <small>Mike</small>' : ''}</button>`).join('')}</div>`;
        header.appendChild(el);
        el.querySelector('.ny-zones').addEventListener('click', e => {
            const b = e.target.closest('.ny-zone');
            if (!b) return;
            zone = b.dataset.zone;
            try { localStorage.setItem('pbm-ny-zone', zone); } catch (err) {}
            tick();
        });
        return el;
    }

    /* ---------- the last ten seconds, full screen ---------- */
    function showOverlay(sec) {
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'ny-overlay';
            overlay.setAttribute('aria-hidden', 'true');
            overlay.innerHTML = '<span class="ny-big"></span>';
            document.body.appendChild(overlay);
        }
        const big = overlay.querySelector('.ny-big');
        if (big.textContent !== String(sec)) {
            big.textContent = sec;
            big.classList.remove('ny-beat');
            void big.offsetWidth;
            big.classList.add('ny-beat');
        }
    }
    function hideOverlay() { if (overlay) { overlay.remove(); overlay = null; } }

    function tick() {
        if (!box) return;
        const t = now();
        const s = state(t);
        const z = zoneList().find(x => x.id === zone) || ZONES[1];
        box.querySelectorAll('.ny-zone').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zone === zone)));
        box.querySelector('.ny-year').textContent = s.year;
        box.classList.toggle('ny-done', s.done);
        if (s.done) {
            box.classList.remove('ny-last');
            hideOverlay();
            box.querySelector('.ny-happy').textContent = `Happy New Year ${s.year}!`;
            box.querySelector('.ny-note').textContent = s.firstDay ? 'Thank you for an amazing year of breaks!' : `Breaks are back for ${s.year}.`;
            document.documentElement.classList.toggle('ny-party', s.firstDay);
            // Midnight just struck here (or the page opened in the first
            // minutes of the year): light up the whole site.
            const key = `${s.year}|${zone}`;
            if (s.since >= 0 && s.since < FINALE_MS && finaleKey !== key) {
                finaleKey = key;
                Finale.start(s.year, FINALE_MS - s.since);
            }
            return;
        }
        document.documentElement.classList.remove('ny-party');
        const left = Math.floor(s.left / 1000);
        const d = Math.floor(left / 86400), h = Math.floor(left / 3600) % 24, m = Math.floor(left / 60) % 60, sec = left % 60;
        box.querySelector('[data-u="d"]').textContent = pad(d);
        box.querySelector('[data-u="h"]').textContent = pad(h);
        box.querySelector('[data-u="m"]').textContent = pad(m);
        box.querySelector('[data-u="s"]').textContent = pad(sec);
        box.classList.toggle('ny-last', left < 60);
        box.querySelector('.ny-final').textContent = left < 60 ? String(sec) : '';
        if (left <= 10 && left > 0) showOverlay(left); else hideOverlay();
        const where = z.own ? 'in your time zone' : `${z.name} Time${z.mike ? ' (Mike\u2019s time)' : ''}`;
        box.querySelector('.ny-note').textContent = `Midnight ${where}`;
        box.querySelector('.ny-clock').setAttribute('aria-label', `${d} days, ${h} hours and ${m} minutes until ${s.year}, ${where}`);
    }

    function start() {
        try {
            const saved = localStorage.getItem('pbm-ny-zone');
            if (saved && zoneList().some(z => z.id === saved)) zone = saved;
        } catch (e) {}
        if (TEST && !clockOffset) {
            // Preview: pretend it is fifteen seconds to midnight in this zone.
            const p = partsIn(Date.now(), zone);
            clockOffset = zonedToUtc(p.year + 1, 1, 1, 0, 0, zone) - 15000 - Date.now();
        }
        if (!box || !box.isConnected) box = build();
        if (!box) return;
        buildSky();
        tick();
        if (!timer) {
            // Tick on the second boundary so the seconds never stutter.
            const go = () => { tick(); timer = setTimeout(go, 1000 - (now() % 1000) + 5); };
            timer = setTimeout(go, 1000 - (now() % 1000) + 5);
        }
    }
    function stop() {
        if (timer) { clearTimeout(timer); timer = null; }
        if (box) { box.remove(); box = null; }
        removeSky();
        hideOverlay();
        Finale.stop();
        document.documentElement.classList.remove('ny-party');
    }
    function sync() {
        if (document.documentElement.getAttribute('data-theme') === 'newyear') start(); else stop();
    }

    /* ==========================================================================
       THE FINALE — fireworks over the whole site for three minutes.
       Drawn on one canvas that lets every tap through to the shop below.
       ========================================================================== */
    const Finale = (() => {
        const COLORS = ['#ffd166', '#ff5ca8', '#b48cff', '#2ec6ff', '#ffffff', '#7dffb0', '#ff8a3d'];
        let canvas = null, ctx = null, raf = null, endAt = 0, last = 0, dpr = 1, w = 0, h = 0;
        let rockets = [], sparks = [], confetti = [], nextLaunch = 0, cheer = null, stopBtn = null, year = NY_YEAR, firstShot = true;
        const phone = () => window.matchMedia('(max-width: 768px), (hover: none), (pointer: coarse)').matches;

        function resize() {
            if (!canvas) return;
            dpr = Math.min(window.devicePixelRatio || 1, phone() ? 1.5 : 2);
            w = window.innerWidth; h = window.innerHeight;
            canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
        }
        // The first shell at midnight writes the new year in the sky.
        function yearShape() {
            const c = document.createElement('canvas');
            const W = 200, H = 70;
            c.width = W; c.height = H;
            const g = c.getContext('2d');
            g.fillStyle = '#fff';
            g.font = '900 64px Inter, Arial, sans-serif';
            g.textAlign = 'center'; g.textBaseline = 'middle';
            g.fillText(String(year), W / 2, H / 2 + 2);
            const data = g.getImageData(0, 0, W, H).data, pts = [];
            for (let y = 0; y < H; y += 3) for (let x = 0; x < W; x += 3) if (data[(y * W + x) * 4 + 3] > 128) pts.push([x - W / 2, y - H / 2]);
            return pts;
        }
        function launch(big) {
            const x = w * (0.08 + Math.random() * 0.84);
            rockets.push({
                x, y: h + 8, vx: (Math.random() - 0.5) * 0.8, vy: -(h * 0.016 + Math.random() * h * 0.006),
                ty: h * (0.12 + Math.random() * 0.4), color: COLORS[Math.floor(Math.random() * COLORS.length)],
                color2: COLORS[Math.floor(Math.random() * COLORS.length)], size: (big ? 1.4 : 1) * (0.8 + Math.random() * 0.45),
                kind: ['peony', 'ring', 'heart', 'star', 'willow', 'crackle'][Math.floor(Math.random() * 6)]
            });
        }
        function explode(r) {
            const cap = phone() ? 520 : 1300;
            if (sparks.length > cap) return;
            const scale = Math.min(w, 900) / 900;
            if (r.kind === 'text') {
                const pts = yearShape();
                const k = 0.045, spread = 2.2 * Math.max(0.55, scale);
                pts.forEach((p, i) => sparks.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: p[0] * spread * k, vy: p[1] * spread * k,
                    life: 0, max: 110 + Math.random() * 20, color: i % 7 ? '#ffd166' : '#fff6c4', drag: 1 - k, g: 0.012, size: 2.2 }));
                return;
            }
            const n = Math.round((r.kind === 'crackle' ? 60 : 70) * r.size * (phone() ? 0.7 : 1));
            const speed = (r.kind === 'willow' ? 3.2 : 4.4) * r.size * Math.max(0.65, scale);
            for (let i = 0; i < n; i++) {
                const a = (i / n) * Math.PI * 2;
                let vx, vy;
                if (r.kind === 'heart') {
                    const hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
                    vx = hx / 16 * speed; vy = hy / 16 * speed;
                } else if (r.kind === 'star') {
                    const rr = 0.55 + 0.45 * Math.abs(Math.cos(a * 2.5));
                    vx = Math.cos(a) * rr * speed; vy = Math.sin(a) * rr * speed;
                } else if (r.kind === 'ring') {
                    vx = Math.cos(a) * speed; vy = Math.sin(a) * speed;
                } else {
                    const u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u), b = Math.random() * Math.PI * 2;
                    vx = Math.cos(b) * s * speed; vy = Math.sin(b) * s * speed;
                }
                sparks.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx, vy, life: 0,
                    max: (r.kind === 'willow' ? 100 : 66) + Math.random() * 22,
                    color: r.kind === 'willow' ? '#ffd166' : (i % 4 === 0 ? r.color2 : r.color),
                    drag: r.kind === 'willow' ? 0.966 : 0.955, g: r.kind === 'willow' ? 0.05 : 0.04,
                    glitter: r.kind === 'crackle' || Math.random() < 0.15, size: 2.4 });
            }
            sparks.push({ flash: true, x: r.x, y: r.y, life: 0, max: 8, color: r.color, size: 60 * r.size });
        }
        function rainConfetti(n) {
            for (let i = 0; i < n; i++) confetti.push({ x: Math.random() * w, y: -20 - Math.random() * h * 0.6, vy: 1.4 + Math.random() * 1.8,
                vx: (Math.random() - 0.5) * 0.8, rot: Math.random() * 6.3, spin: (Math.random() - 0.5) * 0.2, flip: Math.random() * 6.3,
                color: COLORS[i % COLORS.length], r: 4 + Math.random() * 4 });
        }
        function frame(ts) {
            raf = requestAnimationFrame(frame);
            if (document.hidden) return;
            const elapsed = ts - last;
            if (elapsed < 1000 / 30) return;
            const step = Math.min(elapsed / (1000 / 60), 3);
            last = ts;
            const remaining = endAt - Date.now();
            if (remaining <= 0) { stop(); return; }
            // Busy at first, then a steady show, then a few last shells.
            const t = FINALE_MS - remaining;
            if (ts > nextLaunch && remaining > 2500) {
                if (firstShot) { firstShot = false; rockets.push({ x: w / 2, y: h + 8, vx: 0, vy: -(h * 0.02), ty: h * 0.3, color: '#ffd166', color2: '#fff6c4', size: 1.5, kind: 'text' }); }
                else launch(t < 20000 && Math.random() < 0.4);
                const busy = t < 25000 ? 260 : (remaining < 20000 ? 900 : 650);
                nextLaunch = ts + busy * (phone() ? 1.5 : 1) * (0.6 + Math.random() * 0.8);
            }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);
            canvas.style.opacity = remaining < 4000 ? String(remaining / 4000) : '1';
            ctx.globalCompositeOperation = 'lighter';
            for (let i = rockets.length - 1; i >= 0; i--) {
                const r = rockets[i];
                const py = r.y;
                r.y += r.vy * step; r.x += r.vx * step; r.vy *= Math.pow(0.986, step);
                ctx.strokeStyle = r.color; ctx.globalAlpha = 0.9; ctx.lineWidth = 2.4;
                ctx.beginPath(); ctx.moveTo(r.x, py + 12); ctx.lineTo(r.x, r.y); ctx.stroke();
                ctx.fillStyle = '#fff6c4';
                ctx.beginPath(); ctx.arc(r.x, r.y, 2.6, 0, 6.3); ctx.fill();
                if (r.y <= r.ty || r.vy > -1.6) { explode(r); rockets.splice(i, 1); }
            }
            for (let i = sparks.length - 1; i >= 0; i--) {
                const p = sparks[i];
                p.life += step;
                if (p.flash) {
                    const k = 1 - p.life / p.max;
                    if (k <= 0) { sparks.splice(i, 1); continue; }
                    ctx.globalAlpha = 0.25 * k; ctx.fillStyle = p.color;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.3); ctx.fill();
                    continue;
                }
                if (p.life > p.max) { sparks.splice(i, 1); continue; }
                p.px = p.x; p.py = p.y;
                const drag = Math.pow(p.drag, step);
                p.vx *= drag; p.vy = p.vy * drag + p.g * step;
                p.x += p.vx * step; p.y += p.vy * step;
                const k = 1 - p.life / p.max;
                let a = Math.min(1, k * 1.7);
                if (p.glitter && k < 0.55) a *= Math.random() < 0.5 ? 1 : 0.1;
                ctx.globalAlpha = Math.max(0, Math.min(1, a));
                ctx.strokeStyle = p.color; ctx.lineWidth = p.size;
                ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
                ctx.fillStyle = p.color;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.75, 0, 6.3); ctx.fill();
            }
            ctx.globalCompositeOperation = 'source-over';
            for (let i = confetti.length - 1; i >= 0; i--) {
                const c = confetti[i];
                c.y += c.vy * step; c.x += c.vx * step + Math.sin(ts * 0.002 + c.rot) * 0.4; c.rot += c.spin * step; c.flip += 0.08 * step;
                if (c.y > h + 20) { confetti.splice(i, 1); continue; }
                const turn = Math.cos(c.flip);
                ctx.save(); ctx.globalAlpha = 0.9; ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.scale(1, Math.max(0.15, Math.abs(turn)));
                ctx.fillStyle = c.color; ctx.fillRect(-c.r, -c.r * 0.45, c.r * 2, c.r * 0.9); ctx.restore();
            }
            ctx.globalAlpha = 1;
        }
        function showCheer() {
            cheer = document.createElement('div');
            cheer.id = 'ny-cheer';
            cheer.setAttribute('role', 'status');
            cheer.innerHTML = `<span class="ny-cheer-1">Happy New Year</span><span class="ny-cheer-2">${year}</span>`;
            document.body.appendChild(cheer);
            setTimeout(() => { if (cheer) cheer.classList.add('ny-cheer-out'); }, 22000);
            setTimeout(() => { if (cheer) { cheer.remove(); cheer = null; } }, 23500);
        }
        function start(forYear, durationMs) {
            if (canvas || cheer) return;
            year = forYear || NY_YEAR;
            endAt = Date.now() + Math.max(5000, durationMs || FINALE_MS);
            showCheer();
            document.documentElement.classList.add('ny-finale');
            stopBtn = document.createElement('button');
            stopBtn.type = 'button';
            stopBtn.id = 'ny-stop';
            stopBtn.textContent = 'Stop fireworks';
            stopBtn.addEventListener('click', stop);
            document.body.appendChild(stopBtn);
            if (reduced.matches) {
                // No moving sky for anyone who asked for less motion.
                setTimeout(stop, 20000);
                return;
            }
            canvas = document.createElement('canvas');
            canvas.id = 'ny-finale';
            canvas.setAttribute('aria-hidden', 'true');
            document.body.appendChild(canvas);
            ctx = canvas.getContext('2d');
            resize();
            rockets = []; sparks = []; confetti = []; nextLaunch = 0; firstShot = true; last = 0;
            rainConfetti(phone() ? 70 : 140);
            window.addEventListener('resize', resize, { passive: true });
            raf = requestAnimationFrame(frame);
        }
        function stop() {
            if (raf) { cancelAnimationFrame(raf); raf = null; }
            window.removeEventListener('resize', resize);
            if (canvas) { canvas.remove(); canvas = null; ctx = null; }
            if (stopBtn) { stopBtn.remove(); stopBtn = null; }
            if (cheer) { cheer.remove(); cheer = null; }
            document.documentElement.classList.remove('ny-finale');
        }
        return { start, stop, running: () => !!(canvas || cheer) };
    })();

    function init() {
        if (TEST) {
            // The preview keeps the New Year look even after the site's own
            // season arrives from the server.
            const wrap = () => {
                if (typeof window.applyTheme === 'function' && !window.applyTheme.__ny) {
                    const original = window.applyTheme;
                    window.applyTheme = function () { return original.call(this, 'newyear'); };
                    window.applyTheme.__ny = true;
                    window.applyTheme('newyear');
                }
            };
            wrap();
            document.addEventListener('DOMContentLoaded', wrap, { once: true });
        }
        new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        document.addEventListener('visibilitychange', () => { if (!document.hidden && box) tick(); });
        sync();
    }
    window.pbmNewYear = { state: () => state(now()), zones: zoneList, finale: (ms) => Finale.start(NY_YEAR, ms), stopFinale: () => Finale.stop(), finaleRunning: () => Finale.running() };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
})();
