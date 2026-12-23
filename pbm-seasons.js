/* ==========================================================================
   PBM BREAKS · SEASONS
   One file for both pages. The admin panel picks a season; this dresses the
   whole site for it: palette (CSS tokens), the rendered backdrop, the air
   (snow, leaves, confetti, embers, fireworks), the cast of Pokémon behind
   the glass, the favicon, the greeting under the sign and, at New Year, the
   countdown to midnight.

   Phones get compositor-only CSS layers. Desktops get one canvas, drawn at
   30fps only while the tab is visible. Reduced motion gets neither.
   ========================================================================== */
const THEMES = ['crystal', 'birthday', 'halloween', 'christmas', 'thanksgiving', 'newyear'];
const dex = n => `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${n}.png`;

// Suicune stays on the sign in every season: that is the brand. The ambient
// cast behind the glass is what changes.
const CAST = {
    crystal:      { suicune: '245', rayquaza: '384', charizard: '006', gengar: '094', gardevoir: '282', vaporeon: '134', cubone: '104', pichu: '172', magikarp: '129' },
    birthday:     { suicune: '035', rayquaza: '039', charizard: '113', gengar: '300', gardevoir: '175', vaporeon: '183', cubone: '209', pichu: '172', magikarp: '025' },
    halloween:    { suicune: '094', rayquaza: '092', charizard: '354', gengar: '356', gardevoir: '442', vaporeon: '778', cubone: '104', pichu: '479', magikarp: '353' },
    christmas:    { suicune: '471', rayquaza: '225', charizard: '361', gengar: '215', gardevoir: '478', vaporeon: '131', cubone: '087', pichu: '459', magikarp: '363' },
    thanksgiving: { suicune: '143', rayquaza: '842', charizard: '083', gengar: '820', gardevoir: '470', vaporeon: '446', cubone: '216', pichu: '840', magikarp: '710' },
    newyear:      { suicune: '385', rayquaza: '250', charizard: '468', gengar: '151', gardevoir: '700', vaporeon: '133', cubone: '573', pichu: '025', magikarp: '039' }
};

const FAVICONS = {
    crystal: 'favicon-original.svg', halloween: 'favicon-halloween.svg', christmas: 'favicon-christmas.svg',
    birthday: 'favicon-birthday.svg', thanksgiving: 'favicon-thanksgiving.svg', newyear: 'favicon-newyear.svg'
};

const GREETINGS = {
    crystal: '',
    christmas: 'Merry Christmas from Pokeballer Mike',
    halloween: 'Happy Halloween from Pokeballer Mike',
    thanksgiving: 'Happy Thanksgiving from Pokeballer Mike',
    birthday: 'Birthday breaks with Pokeballer Mike',
    newyear: ''
};

function dressCast(theme) {
    const cast = CAST[theme] || CAST.crystal;
    Object.keys(cast).forEach(slot => {
        const img = document.querySelector('.p-' + slot);
        if (img && img.getAttribute('src') !== dex(cast[slot])) img.src = dex(cast[slot]);
    });
}

function updateThemeFavicon(theme) {
    const link = document.getElementById('site-favicon') || document.querySelector('link[rel="icon"]');
    if (!link) return;
    const href = FAVICONS[theme] || FAVICONS.crystal;
    if (link.getAttribute('href') !== href) {
        link.setAttribute('type', 'image/svg+xml');
        link.setAttribute('href', href);
    }
}

/* ---------- THE STAGE ----------
   #pbm-scene holds the phone weather layers and the New Year bursts. It sits
   behind the shop glass, so it never covers a price or a button. */
function pbmScene() {
    let scene = document.getElementById('pbm-scene');
    if (!scene) {
        scene = document.createElement('div');
        scene.id = 'pbm-scene';
        scene.setAttribute('aria-hidden', 'true');
        scene.innerHTML = '<div class="pbm-air pbm-air-a"></div><div class="pbm-air pbm-air-b"></div>' +
            '<div class="pbm-burst pbm-burst-1"></div><div class="pbm-burst pbm-burst-2"></div><div class="pbm-burst pbm-burst-3"></div>';
        document.body.insertBefore(scene, document.body.firstChild);
        const pause = () => scene.toggleAttribute('data-paused', document.hidden);
        document.addEventListener('visibilitychange', pause);
        pause();
    }
    return scene;
}

function pbmGreeting(theme) {
    const header = document.querySelector('header');
    if (!header) return;
    let el = header.querySelector('.pbm-greeting');
    const text = GREETINGS[theme] || '';
    if (!text) { if (el) el.remove(); return; }
    if (!el) {
        el = document.createElement('p');
        el.className = 'pbm-greeting';
        // Directly under the sign, above the shop's one-line introduction.
        header.insertBefore(el, header.querySelector('.pbm-tagline'));
    }
    el.textContent = text;
}

function applyTheme(name) {
    const theme = THEMES.indexOf(name) === -1 ? 'crystal' : name;
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('pbm-theme', theme); } catch (e) {}
    updateThemeFavicon(theme);
    dressCast(theme);
    const scene = pbmScene();
    scene.dataset.season = theme;
    pbmGreeting(theme);
    if (theme === 'newyear') NewYear.start(); else NewYear.stop();
    startWeather(theme);
}

/* ==========================================================================
   NEW YEAR COUNTDOWN
   Midnight is counted in Mike's own clock (Central) by default. Viewers can
   flip it to Eastern, Mountain, Pacific or their own time.
   ========================================================================== */
const NewYear = (() => {
    const ZONES = [
        { id: 'America/New_York', short: 'ET', name: 'Eastern' },
        { id: 'America/Chicago', short: 'CT', name: 'Central', mike: true },
        { id: 'America/Denver', short: 'MT', name: 'Mountain' },
        { id: 'America/Los_Angeles', short: 'PT', name: 'Pacific' }
    ];
    let timer = null, el = null, zone = 'America/Chicago', lastKey = '', celebrated = false;

    function localZone() {
        try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; }
    }
    function zoneList() {
        const own = localZone();
        const list = ZONES.slice();
        if (own && !list.some(z => z.id === own)) list.push({ id: own, short: 'You', name: 'your time', own: true });
        return list;
    }
    // Wall-clock parts of an instant in a zone.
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
            const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
            guess += Date.UTC(y, mo - 1, d, h, mi) - asUtc;
        }
        return guess;
    }
    function state(now) {
        const p = partsIn(now, zone);
        // Through the first half of January the year has already turned.
        if (p.month === 1 && p.day <= 15) return { done: true, year: p.year, firstDay: p.day === 1 };
        const target = zonedToUtc(p.year + 1, 1, 1, 0, 0, zone);
        return { done: false, year: p.year + 1, left: Math.max(0, target - now) };
    }
    function zoneInfo() { return zoneList().find(z => z.id === zone) || ZONES[1]; }
    const pad = n => String(n).padStart(2, '0');

    function build() {
        const header = document.querySelector('header');
        if (!header) return null;
        const box = document.createElement('section');
        box.className = 'pbm-countdown';
        box.setAttribute('aria-label', 'Countdown to the New Year');
        box.innerHTML = `
            <p class="ny-kicker"><span class="ny-spark" aria-hidden="true"></span><span class="ny-title">Countdown to <b class="ny-year"></b></span></p>
            <div class="ny-clock" role="timer" aria-live="off">
                <div class="ny-unit"><span class="ny-num" data-u="d">00</span><span class="ny-lab">Days</span></div>
                <span class="ny-colon" aria-hidden="true">:</span>
                <div class="ny-unit"><span class="ny-num" data-u="h">00</span><span class="ny-lab">Hours</span></div>
                <span class="ny-colon" aria-hidden="true">:</span>
                <div class="ny-unit"><span class="ny-num" data-u="m">00</span><span class="ny-lab">Minutes</span></div>
                <span class="ny-colon" aria-hidden="true">:</span>
                <div class="ny-unit"><span class="ny-num" data-u="s">00</span><span class="ny-lab">Seconds</span></div>
            </div>
            <div class="ny-final" aria-hidden="true"></div>
            <p class="ny-happy"></p>
            <p class="ny-note"></p>
            <div class="ny-zones" role="group" aria-label="Choose a time zone"></div>`;
        header.appendChild(box);
        const zones = box.querySelector('.ny-zones');
        zones.innerHTML = zoneList().map(z =>
            `<button type="button" class="ny-zone" data-zone="${z.id}" aria-pressed="false" title="${z.own ? 'Your time zone' : z.name + ' Time'}">${z.short}${z.mike ? '<small>Mike</small>' : ''}</button>`).join('');
        zones.addEventListener('click', e => {
            const b = e.target.closest('.ny-zone');
            if (!b) return;
            zone = b.dataset.zone;
            try { localStorage.setItem('pbm-ny-zone', zone); } catch (err) {}
            lastKey = '';
            tick();
        });
        return box;
    }

    function setNum(node, value) {
        if (node.textContent === value) return;
        node.textContent = value;
        node.classList.remove('ny-roll');
        void node.offsetWidth;  // restart the little roll
        node.classList.add('ny-roll');
    }

    function tick() {
        if (!el) return;
        const now = Date.now();
        const s = state(now);
        const z = zoneInfo();
        el.querySelectorAll('.ny-zone').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zone === zone)));
        el.querySelector('.ny-year').textContent = s.year;
        if (s.done) {
            el.classList.add('ny-done');
            el.classList.remove('ny-last');
            el.querySelector('.ny-happy').textContent = `Happy New Year ${s.year}!`;
            el.querySelector('.ny-note').textContent = s.firstDay
                ? 'Thank you for an amazing year of breaks. Let\u2019s rip some packs.'
                : `Breaks are back for ${s.year}. Thanks for being here.`;
            if (!celebrated && s.firstDay) { celebrated = true; wxFinale(); }
            return;
        }
        el.classList.remove('ny-done');
        const t = Math.floor(s.left / 1000);
        const d = Math.floor(t / 86400), h = Math.floor(t / 3600) % 24, m = Math.floor(t / 60) % 60, sec = t % 60;
        setNum(el.querySelector('[data-u="d"]'), pad(d));
        setNum(el.querySelector('[data-u="h"]'), pad(h));
        setNum(el.querySelector('[data-u="m"]'), pad(m));
        setNum(el.querySelector('[data-u="s"]'), pad(sec));
        const last = t < 60;
        el.classList.toggle('ny-last', last);
        if (last) setNum(el.querySelector('.ny-final'), String(sec));
        const where = z.own ? 'in your time zone' : `${z.name} Time${z.mike ? ' \u00b7 Mike\u2019s stream clock' : ''}`;
        el.querySelector('.ny-note').textContent = `Midnight ${where}`;
        const key = `${d}:${h}:${m}`;
        if (key !== lastKey) {
            lastKey = key;
            el.querySelector('.ny-clock').setAttribute('aria-label',
                `${d} days, ${h} hours and ${m} minutes until ${s.year}, ${where}`);
        }
        if (t === 0 && !celebrated) { celebrated = true; wxFinale(); }
    }

    function start() {
        try {
            const saved = localStorage.getItem('pbm-ny-zone');
            if (saved && zoneList().some(z => z.id === saved)) zone = saved;
        } catch (e) {}
        if (!el || !el.isConnected) el = build();
        if (!el) return;
        tick();
        if (!timer) {
            // Tick on the second boundary so the seconds never stutter.
            const go = () => { tick(); timer = setTimeout(go, 1000 - (Date.now() % 1000) + 5); };
            timer = setTimeout(go, 1000 - (Date.now() % 1000) + 5);
        }
    }
    function stop() {
        if (timer) { clearTimeout(timer); timer = null; }
        if (el) { el.remove(); el = null; }
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && el) tick(); });
    return { start, stop, state: () => state(Date.now()), zones: zoneList };
})();

/* ==========================================================================
   WEATHER (desktop canvas)
   Snow with depth of field, real maple leaves turning in the light, foil
   confetti, rising embers, crystal glints, and New Year fireworks.
   ========================================================================== */
const WEATHER = {
    crystal:      { n: 34, kind: 'glint', colors: ['#9ef7ff', '#d8b8ff', '#ffffff'] },
    birthday:     { n: 70, kind: 'confetti', colors: ['#ff5ca8', '#ffd166', '#ffffff', '#b05cff', '#ffb0e0'] },
    halloween:    { n: 46, kind: 'ember', colors: ['#ff8a2a', '#ffb347', '#ff5a1a'] },
    christmas:    { n: 120, kind: 'snow', colors: ['#ffffff'] },
    thanksgiving: { n: 26, kind: 'maple', colors: [] },
    newyear:      { n: 34, kind: 'fireworks', colors: ['#ffc861', '#ff4fb8', '#5ff3ff', '#b58cff', '#fff4d6', '#ff8a2a'] }
};
const weatherReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const weatherStaticScreen = window.matchMedia('(max-width: 768px), (hover: none), (pointer: coarse)');
let wxRaf = null, wxParts = [], wxSpec = null, wxCanvas = null, wxCtx = null, wxDpr = 1, wxLastFrame = 0;
let wxRockets = [], wxSparks = [], wxNextLaunch = 0, wxFinaleUntil = 0;
const wxSprites = {};

function wxSoftDisc() {
    if (wxSprites.disc) return wxSprites.disc;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.45, 'rgba(255,255,255,0.55)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    return (wxSprites.disc = c);
}
function wxLeaves() {
    if (wxSprites.leaves) return wxSprites.leaves;
    wxSprites.leaves = [0, 1, 2].map(i => { const im = new Image(); im.src = `seasons/sprite-leaf-${i}.webp`; return im; });
    return wxSprites.leaves;
}

function wxResize() {
    if (!wxCanvas) return;
    wxDpr = Math.min(window.devicePixelRatio || 1, 2);
    wxCanvas.width = Math.floor(window.innerWidth * wxDpr);
    wxCanvas.height = Math.floor(window.innerHeight * wxDpr);
    wxCanvas.style.width = '100%';
    wxCanvas.style.height = '100%';
}

function wxSeed() {
    const w = window.innerWidth, h = window.innerHeight;
    const count = w < 1100 ? Math.round(wxSpec.n * 0.7) : wxSpec.n;
    wxParts = [];
    wxRockets = []; wxSparks = []; wxNextLaunch = 0;
    const k = wxSpec.kind;
    for (let i = 0; i < count; i++) {
        const depth = Math.random();  // 0 far .. 1 near
        const p = {
            x: Math.random() * w, y: Math.random() * h, depth,
            phase: Math.random() * Math.PI * 2, drift: 0.3 + Math.random() * 0.7,
            rot: Math.random() * Math.PI * 2, spin: (Math.random() - 0.5) * 0.05,
            flip: Math.random() * Math.PI * 2, flipSpeed: 0.02 + Math.random() * 0.05,
            color: wxSpec.colors.length ? wxSpec.colors[i % wxSpec.colors.length] : null,
            sprite: i % 3
        };
        if (k === 'snow') {
            p.r = depth > 0.92 ? 7 + Math.random() * 9 : 0.8 + depth * 2.6;
            p.vy = 0.25 + depth * 1.1;
            p.alpha = depth > 0.92 ? 0.16 + Math.random() * 0.12 : 0.35 + depth * 0.5;
        } else if (k === 'maple') {
            p.r = 16 + depth * 22;
            p.vy = 0.35 + depth * 0.8;
            p.alpha = 0.55 + depth * 0.45;
        } else if (k === 'confetti') {
            p.r = 3 + depth * 4;
            p.vy = 0.45 + depth * 1.0;
            p.alpha = 0.6 + depth * 0.4;
        } else if (k === 'ember') {
            p.r = 0.8 + depth * 2.2;
            p.vy = -(0.25 + depth * 0.7);
            p.alpha = 0.4 + depth * 0.5;
            p.y = h * (0.4 + Math.random() * 0.6);
        } else if (k === 'glint') {
            p.r = 0.8 + depth * 1.8;
            p.vy = -(0.04 + depth * 0.12);
            p.alpha = 0.25 + depth * 0.5;
        } else {  // fireworks: a little falling gold glitter between bursts
            p.r = 0.7 + depth * 1.4;
            p.vy = 0.18 + depth * 0.45;
            p.alpha = 0.25 + depth * 0.45;
            p.color = ['#ffe08a', '#fff4d6', '#ffc861'][i % 3];
        }
        wxParts.push(p);
    }
}

function wxLaunch(w, h, big) {
    const palette = WEATHER.newyear.colors;
    // Keep most bursts off the sign in the middle of the screen.
    const side = Math.random() < 0.5 ? 0 : 1;
    const x = big ? w * (0.2 + Math.random() * 0.6) : (side ? w * (0.68 + Math.random() * 0.3) : w * (0.02 + Math.random() * 0.3));
    wxRockets.push({
        x, y: h + 10,
        tx: x + (Math.random() - 0.5) * 60,
        ty: h * (0.1 + Math.random() * 0.32),
        vy: -(h * 0.018 + Math.random() * h * 0.006),
        color: palette[Math.floor(Math.random() * palette.length)],
        color2: palette[Math.floor(Math.random() * palette.length)],
        size: (big ? 1.35 : 1) * (0.75 + Math.random() * 0.5),
        kind: Math.random() < 0.3 ? 'willow' : (Math.random() < 0.5 ? 'peony' : 'ring')
    });
}

function wxExplode(r) {
    const n = Math.round((r.kind === 'willow' ? 90 : 70) * r.size);
    const speed = (r.kind === 'willow' ? 3.3 : 4.2) * r.size;
    for (let i = 0; i < n; i++) {
        // Directions on a sphere, projected: a natural dense rim.
        const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2;
        let s = Math.sqrt(1 - u * u);
        if (r.kind === 'ring') s = 0.92 + Math.random() * 0.08;
        const v = speed * (0.9 + Math.random() * 0.2);
        wxSparks.push({
            x: r.x, y: r.y, px: r.x, py: r.y,
            vx: Math.cos(a) * s * v, vy: Math.sin(a) * s * v,
            life: 0, max: (r.kind === 'willow' ? 95 : 62) + Math.random() * 20,
            color: i % 5 === 0 ? r.color2 : r.color,
            drag: r.kind === 'willow' ? 0.965 : 0.955,
            g: r.kind === 'willow' ? 0.045 : 0.035,
            glitter: r.kind !== 'ring' && Math.random() < 0.35
        });
    }
    wxSparks.push({ flash: true, x: r.x, y: r.y, life: 0, max: 10, color: r.color, size: 120 * r.size });
}

function wxFinale() { wxFinaleUntil = performance.now() + 30000; }

function wxDrawFireworks(ctx, w, h, step, ts) {
    const finale = ts < wxFinaleUntil;
    if (ts > wxNextLaunch) {
        wxLaunch(w, h, finale && Math.random() < 0.5);
        wxNextLaunch = ts + (finale ? 260 + Math.random() * 380 : 1300 + Math.random() * 1900);
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = wxRockets.length - 1; i >= 0; i--) {
        const r = wxRockets[i];
        const py = r.y;
        r.y += r.vy * step;
        r.vy *= Math.pow(0.985, step);
        r.x += (r.tx - r.x) * 0.02 * step;
        ctx.strokeStyle = 'rgba(255,220,170,0.55)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(r.x, py + 14); ctx.lineTo(r.x, r.y); ctx.stroke();
        if (r.y <= r.ty || r.vy > -2) { wxExplode(r); wxRockets.splice(i, 1); }
    }
    const disc = wxSoftDisc();
    for (let i = wxSparks.length - 1; i >= 0; i--) {
        const p = wxSparks[i];
        p.life += step;
        if (p.flash) {
            const k = 1 - p.life / p.max;
            if (k <= 0) { wxSparks.splice(i, 1); continue; }
            ctx.globalAlpha = 0.35 * k;
            ctx.drawImage(disc, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
            continue;
        }
        if (p.life > p.max) { wxSparks.splice(i, 1); continue; }
        p.px = p.x; p.py = p.y;
        const drag = Math.pow(p.drag, step);
        p.vx *= drag; p.vy = p.vy * drag + p.g * step;
        p.x += p.vx * step; p.y += p.vy * step;
        const k = 1 - p.life / p.max;
        let a = Math.min(1, k * 1.6);
        if (p.glitter && k < 0.5) a *= Math.random() < 0.5 ? 1.4 : 0.15;
        ctx.globalAlpha = Math.max(0, Math.min(1, a));
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.px - p.vx * 2.2, p.py - p.vy * 2.2);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.globalAlpha = Math.max(0, a * 0.5);
        ctx.drawImage(disc, p.x - 4, p.y - 4, 8, 8);
    }
    ctx.globalCompositeOperation = 'source-over';
}

function wxDraw(ts) {
    if (!wxCtx || document.hidden || weatherReducedMotion.matches || weatherStaticScreen.matches) {
        wxStop();
        return;
    }
    wxRaf = requestAnimationFrame(wxDraw);
    // The atmosphere runs at 30fps independently of display refresh rate.
    const elapsed = ts - wxLastFrame;
    if (elapsed < 1000 / 30) return;
    const step = Math.min(elapsed / (1000 / 60), 3);
    wxLastFrame = ts;
    const w = window.innerWidth, h = window.innerHeight;
    const ctx = wxCtx;
    ctx.setTransform(wxDpr, 0, 0, wxDpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const t = ts * 0.001;
    const kind = wxSpec.kind;
    const disc = wxSoftDisc();
    const leaves = kind === 'maple' ? wxLeaves() : null;

    if (kind === 'fireworks') wxDrawFireworks(ctx, w, h, step, ts);

    for (const p of wxParts) {
        p.y += p.vy * step;
        p.x += Math.sin(t * p.drift + p.phase) * (kind === 'maple' ? 0.9 : 0.4) * step;
        p.rot += p.spin * step;
        p.flip += p.flipSpeed * step;
        if (p.vy < 0 && p.y < -30) { p.y = h + 20; p.x = Math.random() * w; }
        if (p.vy > 0 && p.y > h + 40) { p.y = -40; p.x = Math.random() * w; }

        if (kind === 'snow') {
            ctx.globalAlpha = p.alpha;
            const s = p.r * (p.depth > 0.92 ? 2.4 : 2.2);
            ctx.drawImage(disc, p.x - s, p.y - s, s * 2, s * 2);
        } else if (kind === 'maple') {
            const im = leaves[p.sprite];
            if (!im.complete || !im.naturalWidth) continue;
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.scale(Math.cos(p.flip), 1);  // the leaf turning over as it falls
            ctx.drawImage(im, -p.r, -p.r, p.r * 2, p.r * 2);
            ctx.restore();
        } else if (kind === 'confetti') {
            const turn = Math.cos(p.flip);
            ctx.save();
            ctx.globalAlpha = p.alpha * (0.55 + 0.45 * Math.abs(turn));
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.scale(1, Math.max(0.15, Math.abs(turn)));
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
            if (Math.abs(turn) > 0.9) {  // foil catching the light
                ctx.fillStyle = 'rgba(255,255,255,0.55)';
                ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.3);
            }
            ctx.restore();
        } else {
            // embers, glints and glitter: a hot core in a soft glow
            const flicker = kind === 'ember' ? 0.65 + 0.35 * Math.sin(t * 6 + p.phase * 3) : 0.6 + 0.4 * Math.sin(t * 2 + p.phase);
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = p.alpha * flicker;
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = p.alpha * flicker * 0.35;
            const g = p.r * 6;
            ctx.drawImage(disc, p.x - g, p.y - g, g * 2, g * 2);
            if (kind === 'glint' && p.depth > 0.75) {
                ctx.globalAlpha = p.alpha * flicker * 0.6;
                ctx.fillRect(p.x - p.r * 7, p.y - 0.5, p.r * 14, 1);
                ctx.fillRect(p.x - 0.5, p.y - p.r * 7, 1, p.r * 14);
            }
            ctx.globalCompositeOperation = 'source-over';
        }
    }
    ctx.globalAlpha = 1;
}

function wxStop() { if (wxRaf) { cancelAnimationFrame(wxRaf); wxRaf = null; } }

function startWeather(theme) {
    wxCanvas = document.getElementById('weather');
    if (!wxCanvas) return;
    wxStop();
    if (weatherReducedMotion.matches || weatherStaticScreen.matches) {
        wxCanvas.style.display = 'none';
        wxCtx = null;
        return;
    }
    wxCanvas.style.display = '';
    wxSpec = WEATHER[theme] || WEATHER.crystal;
    wxCtx = wxCanvas.getContext('2d');
    if (!wxCtx) return;
    wxResize();
    wxSeed();
    wxLastFrame = 0;
    if (!document.hidden) wxRaf = requestAnimationFrame(wxDraw);
}

let wxResizeTimer = null;
window.addEventListener('resize', () => {
    clearTimeout(wxResizeTimer);
    wxResizeTimer = setTimeout(() => { if (wxCtx) { wxResize(); wxSeed(); } }, 200);
}, { passive: true });

document.addEventListener('visibilitychange', () => {
    if (document.hidden) wxStop();
    else startWeather(document.documentElement.getAttribute('data-theme'));
});
[weatherReducedMotion, weatherStaticScreen].forEach(query => query.addEventListener('change', () => {
    startWeather(document.documentElement.getAttribute('data-theme'));
}));

// The copyright year follows the calendar, so 1 January needs no edit.
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
