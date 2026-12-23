/* PBM BREAKS — New Year.
   Hand-drawn props in the same style as the other seasons, and a countdown
   to midnight. Midnight is counted in Mike's own clock (Central) by
   default; viewers can flip it to Eastern, Mountain, Pacific or their own
   time. The countdown appears by itself whenever the New Year season is on. */

// The year we are counting towards: next year in December, this year after.
const NY_YEAR = (() => { const d = new Date(); return d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear(); })();

const NY_PROPS = {
    // A gold wire with hanging stars and sequins. The wire leaves each edge
    // at the same height, so the tile repeats as one unbroken string.
    garland: `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90" viewBox="0 0 160 90">
        <path d="M0 8 Q80 42 160 8" stroke="#c99a2e" stroke-width="3" fill="none"/>
        <path d="M40 19 L40 30" stroke="#c99a2e" stroke-width="2"/>
        <path d="M40 30 l4 9 10 1 -8 6 3 10 -9-5 -9 5 3-10 -8-6 10-1z" fill="#ffd166" stroke="#fff1b8" stroke-width="1.5"/>
        <path d="M80 24 L80 34" stroke="#c99a2e" stroke-width="2"/>
        <circle cx="80" cy="44" r="10" fill="#b48cff" stroke="#e7d9ff" stroke-width="2"/>
        <circle cx="76" cy="40" r="3" fill="#ffffff" opacity=".7"/>
        <path d="M120 19 L120 30" stroke="#c99a2e" stroke-width="2"/>
        <path d="M120 30 l4 9 10 1 -8 6 3 10 -9-5 -9 5 3-10 -8-6 10-1z" fill="#eef0ff" stroke="#ffffff" stroke-width="1.5"/></svg>`,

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

    // A cartoon firework: spokes with a dot at each end.
    burst: (color, color2) => {
        let spokes = '';
        for (let i = 0; i < 12; i++) {
            const a = i * Math.PI / 6;
            const x1 = 50 + Math.cos(a) * 14, y1 = 50 + Math.sin(a) * 14;
            const x2 = 50 + Math.cos(a) * 38, y2 = 50 + Math.sin(a) * 38;
            const c = i % 2 ? color2 : color;
            spokes += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` +
                `<circle cx="${(50 + Math.cos(a) * 45).toFixed(1)}" cy="${(50 + Math.sin(a) * 45).toFixed(1)}" r="3.5" fill="${c}"/>`;
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${spokes}<circle cx="50" cy="50" r="6" fill="#fff6c4"/></svg>`;
    }
};

/* ---------- THE COUNTDOWN ---------- */
(() => {
    'use strict';
    const ZONES = [
        { id: 'America/New_York', short: 'ET', name: 'Eastern' },
        { id: 'America/Chicago', short: 'CT', name: 'Central', mike: true },
        { id: 'America/Denver', short: 'MT', name: 'Mountain' },
        { id: 'America/Los_Angeles', short: 'PT', name: 'Pacific' }
    ];
    let zone = 'America/Chicago', box = null, timer = null;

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
    function state(now) {
        const p = partsIn(now, zone);
        // For the first half of January the year has already turned.
        if (p.month === 1 && p.day <= 15) return { done: true, year: p.year, firstDay: p.day === 1 };
        return { done: false, year: p.year + 1, left: Math.max(0, zonedToUtc(p.year + 1, 1, 1, 0, 0, zone) - now) };
    }
    const pad = n => String(n).padStart(2, '0');

    function build() {
        const header = document.querySelector('header');
        if (!header) return null;
        const el = document.createElement('section');
        el.className = 'ny-countdown';
        el.setAttribute('aria-label', 'Countdown to the New Year');
        el.innerHTML = `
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

    function tick() {
        if (!box) return;
        const now = Date.now();
        const s = state(now);
        const z = zoneList().find(x => x.id === zone) || ZONES[1];
        box.querySelectorAll('.ny-zone').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zone === zone)));
        box.querySelector('.ny-year').textContent = s.year;
        box.classList.toggle('ny-done', s.done);
        if (s.done) {
            box.classList.remove('ny-last');
            box.querySelector('.ny-happy').textContent = `Happy New Year ${s.year}!`;
            box.querySelector('.ny-note').textContent = s.firstDay ? 'Thank you for an amazing year of breaks!' : `Breaks are back for ${s.year}.`;
            document.documentElement.classList.toggle('ny-party', s.firstDay);
            return;
        }
        document.documentElement.classList.remove('ny-party');
        const t = Math.floor(s.left / 1000);
        const d = Math.floor(t / 86400), h = Math.floor(t / 3600) % 24, m = Math.floor(t / 60) % 60, sec = t % 60;
        box.querySelector('[data-u="d"]').textContent = pad(d);
        box.querySelector('[data-u="h"]').textContent = pad(h);
        box.querySelector('[data-u="m"]').textContent = pad(m);
        box.querySelector('[data-u="s"]').textContent = pad(sec);
        box.classList.toggle('ny-last', t < 60);
        box.querySelector('.ny-final').textContent = t < 60 ? String(sec) : '';
        const where = z.own ? 'in your time zone' : `${z.name} Time${z.mike ? ' (Mike\u2019s time)' : ''}`;
        box.querySelector('.ny-note').textContent = `Midnight ${where}`;
        box.querySelector('.ny-clock').setAttribute('aria-label', `${d} days, ${h} hours and ${m} minutes until ${s.year}, ${where}`);
    }

    function start() {
        try {
            const saved = localStorage.getItem('pbm-ny-zone');
            if (saved && zoneList().some(z => z.id === saved)) zone = saved;
        } catch (e) {}
        if (!box || !box.isConnected) box = build();
        if (!box) return;
        tick();
        if (!timer) {
            // Tick on the second boundary so the seconds never stutter.
            const go = () => { tick(); timer = setTimeout(go, 1000 - (Date.now() % 1000) + 5); };
            timer = setTimeout(go, 1000 - (Date.now() % 1000) + 5);
        }
    }
    function stop() {
        if (timer) { clearTimeout(timer); timer = null; }
        if (box) { box.remove(); box = null; }
        document.documentElement.classList.remove('ny-party');
    }
    function sync() {
        if (document.documentElement.getAttribute('data-theme') === 'newyear') start(); else stop();
    }
    function init() {
        new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        document.addEventListener('visibilitychange', () => { if (!document.hidden && box) tick(); });
        sync();
    }
    window.pbmNewYear = { state: () => state(Date.now()), zones: zoneList };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
})();
