/* Local vector seasonal scenes: no image downloads or animation loops. */
(() => {
  'use strict';
  if (window.__pbmCinematicSeasons) return;
  window.__pbmCinematicSeasons = true;

  const svg = content => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 320" fill="none" aria-hidden="true" focusable="false">${content}</svg>`;
  const sparkles = '<g fill="#fff0b8"><path d="m42 78 5 12 12 5-12 5-5 12-5-12-12-5 12-5ZM255 218l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z"/><circle cx="248" cy="78" r="3"/><circle cx="56" cy="242" r="3"/></g>';
  const ball = (x, y, r, color) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff3e5" stroke="#261d38" stroke-width="${r * .1}"/><path d="M-${r} 0a${r} ${r} 0 0 1 ${r * 2} 0Z" fill="${color}"/><path d="M-${r} 0h${r * 2}" stroke="#261d38" stroke-width="${r * .12}"/><circle r="${r * .24}" fill="#fff5df" stroke="#261d38" stroke-width="${r * .08}"/><circle r="${r * .11}" fill="#fff"/></g>`;
  const pumpkin = svg(`${sparkles}<ellipse cx="150" cy="279" rx="100" ry="11" fill="#140c24" opacity=".5"/><path d="M149 86q-9-31 15-45l18 9q-24 11-15 40" fill="#81b94b" stroke="#213d32" stroke-width="4"/><ellipse cx="150" cy="181" rx="107" ry="95" fill="#ff9b36" stroke="#ffd280" stroke-width="3"/><path d="M150 87c-62 37-62 151 0 188M150 87c62 37 62 151 0 188" stroke="#c65b2f" stroke-width="5" opacity=".6"/><path d="m88 153 29-20 12 31-34-1ZM212 153l-29-20-12 31 34-1Z" fill="#38223e"/><path d="M44 188h212" stroke="#38223e" stroke-width="12"/><path d="M73 218q77 83 154 0l-25 8-8 18-23-3-21 14-22-14-22 3-9-18Z" fill="#38223e"/>${ball(150, 188, 22, '#c774ff')}`);
  const gengar = svg(`${sparkles}<ellipse cx="150" cy="286" rx="100" ry="12" fill="#140c24" opacity=".5"/><path d="m71 133-21-72 64 35 22-24 11 24 25-28 13 33 63-40-20 83q35 49 13 97l18 24-45-3-22 25-28-8-29 7-25-24-42 4 18-28q-21-52 14-105Z" fill="#8e61c1" stroke="#bca0f3" stroke-width="3"/><path d="m76 146 54 12-13 29-32-12ZM224 146l-54 12 13 29 32-12Z" fill="#ff786c"/><path d="m115 158-2 19m72-19 2 19" stroke="#281f3f" stroke-width="7"/><path d="M81 199q69 31 138 0-11 64-69 65-58-1-69-65Z" fill="#fff4dd" stroke="#452f66" stroke-width="4"/><path d="M90 222q60 24 120 0m-92-13 4 43m28-39v50m28-54-4 43" stroke="#76508b" stroke-width="3"/>`);
  const tree = svg(`${sparkles}<ellipse cx="150" cy="293" rx="110" ry="12" fill="#06312d" opacity=".55"/><rect x="137" y="258" width="27" height="35" rx="5" fill="#9c6850"/><path d="m150 51 61 103h-27l56 67h-31l44 54H47l44-54H60l56-67H89Z" fill="#167c69" stroke="#84ecc5" stroke-width="3"/><path d="m150 68 37 66h-19l39 61h-25l38 56" stroke="#42bd8c" stroke-width="9" stroke-linecap="round"/><path d="M100 151q51 29 100 0M76 218q74 26 147-1" stroke="#f4edbb" stroke-width="5" stroke-linecap="round"/><path d="m150 19 10 20 22 3-16 15 4 22-20-11-20 11 4-22-16-15 22-3Z" fill="#ffe4a0" stroke="#fff4d2" stroke-width="2"/>${ball(126, 165, 13, '#ed5667')}${ball(178, 225, 15, '#ed5667')}${ball(111, 246, 12, '#6ccaf4')}<path d="M64 278h173" stroke="#d9fff2" stroke-width="9" stroke-linecap="round"/>`);
  const winterBall = svg(`${sparkles}<g stroke="#b5f0ff" stroke-width="3" stroke-linecap="round"><path d="M49 133v36m-16-27 32 18m-32 0 32-18M246 105v30m-13-23 26 16m-26 0 26-16"/></g><ellipse cx="150" cy="280" rx="98" ry="12" fill="#092d35" opacity=".5"/>${ball(150, 190, 85, '#e55268')}<path d="M84 122q-3-79 98-82 37 0 54 61-39-22-58-6l-10 19Z" fill="#d94362" stroke="#ffa2ad" stroke-width="3"/><path d="M89 118q55-32 113 0" stroke="#ecfff6" stroke-width="23" stroke-linecap="round"/><circle cx="235" cy="105" r="17" fill="#ecfff6"/><path d="m108 155 13-7" stroke="#ffb1ad" stroke-width="6" stroke-linecap="round"/>`);
  const cake = svg(`${sparkles}<ellipse cx="150" cy="282" rx="118" ry="15" fill="#9a70cc" opacity=".45"/><rect x="57" y="155" width="186" height="119" rx="20" fill="#ee6eaf" stroke="#ffd7ea" stroke-width="3"/><path d="M58 182q18 20 37 0 18-20 37 0 18 20 37 0 18-20 37 0 18 20 37 0v-22q0-13-16-13H75q-17 0-17 13Z" fill="#fff0e5"/>${ball(150, 227, 32, '#b68bfa')}<path d="M104 151v-42m91 42v-42" stroke="#98e7ed" stroke-width="9" stroke-linecap="round"/><path d="m151 63-17 42h17l-9 33 29-47h-19l11-28Z" fill="#ffe08c" stroke="#fff0bb" stroke-width="2"/><path d="M104 101q-11-16 0-28 11 12 0 28Zm91 0q-11-16 0-28 11 12 0 28Z" fill="#ffd870"/><path d="m81 225 6 8m127-8-6 8M93 252l8-4m96 4-8-4" stroke="#ffe6ba" stroke-width="5" stroke-linecap="round"/>`);
  const partyBall = svg(`${sparkles}<ellipse cx="150" cy="282" rx="102" ry="12" fill="#34204e" opacity=".5"/><path d="M103 143Q59 62 75 34q36 5 60 99M171 134q33-81 65-90 17 30-33 113" fill="#ffd66c" stroke="#ffe8a6" stroke-width="3"/><path d="M76 35q-5 23 6 47l28-15q-18-28-34-32ZM236 44q4 18-6 42l-27-11q18-26 33-31Z" fill="#493751"/>${ball(150, 191, 84, '#ffd36a')}<circle cx="90" cy="176" r="15" fill="#ef807e"/><circle cx="210" cy="176" r="15" fill="#ef807e"/><path d="m148 47 37 87-72-2Z" fill="#ba8af5" stroke="#f2d4ff" stroke-width="3"/><path d="m130 91 38 10m-44 9 49 9" stroke="#ffd77d" stroke-width="6"/><circle cx="149" cy="45" r="10" fill="#ffdb87"/>`);

  const turkey = svg(`${sparkles}<ellipse cx="150" cy="290" rx="104" ry="12" fill="#1c0c04" opacity=".5"/><g transform="translate(150 196)"><ellipse cx="0" cy="-86" rx="27" ry="90" fill="#c8362f" stroke="#ffd9a0" stroke-width="3" transform="rotate(-72)"/><ellipse cx="0" cy="-86" rx="27" ry="90" fill="#f08a2e" stroke="#ffd9a0" stroke-width="3" transform="rotate(-48)"/><ellipse cx="0" cy="-86" rx="27" ry="90" fill="#f7b84a" stroke="#ffd9a0" stroke-width="3" transform="rotate(-24)"/><ellipse cx="0" cy="-86" rx="27" ry="90" fill="#c8362f" stroke="#ffd9a0" stroke-width="3" transform="rotate(0)"/><ellipse cx="0" cy="-86" rx="27" ry="90" fill="#f7b84a" stroke="#ffd9a0" stroke-width="3" transform="rotate(24)"/><ellipse cx="0" cy="-86" rx="27" ry="90" fill="#f08a2e" stroke="#ffd9a0" stroke-width="3" transform="rotate(48)"/><ellipse cx="0" cy="-86" rx="27" ry="90" fill="#c8362f" stroke="#ffd9a0" stroke-width="3" transform="rotate(72)"/><ellipse cx="0" cy="-158" rx="13" ry="15" fill="#fff0cf" opacity=".6" transform="rotate(-72)"/><ellipse cx="0" cy="-158" rx="13" ry="15" fill="#fff0cf" opacity=".6" transform="rotate(-48)"/><ellipse cx="0" cy="-158" rx="13" ry="15" fill="#fff0cf" opacity=".6" transform="rotate(-24)"/><ellipse cx="0" cy="-158" rx="13" ry="15" fill="#fff0cf" opacity=".6" transform="rotate(0)"/><ellipse cx="0" cy="-158" rx="13" ry="15" fill="#fff0cf" opacity=".6" transform="rotate(24)"/><ellipse cx="0" cy="-158" rx="13" ry="15" fill="#fff0cf" opacity=".6" transform="rotate(48)"/><ellipse cx="0" cy="-158" rx="13" ry="15" fill="#fff0cf" opacity=".6" transform="rotate(72)"/></g><path d="M126 262l-6 24m6-24 10 22M174 262l6 24m-6-24-10 22" stroke="#f7b84a" stroke-width="7" stroke-linecap="round"/><ellipse cx="150" cy="208" rx="72" ry="64" fill="#7a4422" stroke="#e8b07a" stroke-width="3"/><ellipse cx="150" cy="222" rx="44" ry="40" fill="#96592f"/><path d="M86 200q-14 30 18 52 12-26-18-52ZM214 200q14 30-18 52-12-26 18-52Z" fill="#5f3318"/><circle cx="150" cy="126" r="32" fill="#9a6338" stroke="#e8b07a" stroke-width="3"/><circle cx="138" cy="118" r="8" fill="#fff"/><circle cx="162" cy="118" r="8" fill="#fff"/><circle cx="140" cy="119" r="4" fill="#24130a"/><circle cx="160" cy="119" r="4" fill="#24130a"/><path d="M150 128l-13 9h26Z" fill="#f7b84a" stroke="#ffe0a3" stroke-width="2"/><path d="M154 138q15 12 6 34-13-8-11-33Z" fill="#e0443e"/>`);
  const cornucopia = svg(`${sparkles}<ellipse cx="150" cy="292" rx="112" ry="12" fill="#1c0c04" opacity=".5"/><g transform="translate(300 0) scale(-1 1)"><path d="M52 118C26 96 54 66 78 88c34 30 90 44 160 46l4 110c-78 0-146-26-176-68-12-18-12-40-14-58Z" fill="#c88a3c" stroke="#ffd9a0" stroke-width="3"/><g stroke="#8a5a24" stroke-width="5" fill="none" stroke-linecap="round"><path d="M104 102c-8 32-6 66 8 92M146 118c-8 36-6 72 8 100M190 128c-8 38-6 76 8 104"/><path d="M64 140c60 26 120 34 178 34M76 184c56 24 116 30 166 30"/><path d="M52 118c-18-12-6-36 12-26"/></g><ellipse cx="240" cy="188" rx="26" ry="56" fill="#6a3f16" stroke="#ffd9a0" stroke-width="3"/></g><ellipse cx="88" cy="258" rx="54" ry="36" fill="#f08a2e" stroke="#ffd280" stroke-width="3"/><path d="M88 222c-24 10-24 62 0 72M88 222c24 10 24 62 0 72" stroke="#c65b2f" stroke-width="4" opacity=".6"/><path d="M84 222q-2-16 10-22" stroke="#5a3b1a" stroke-width="7" stroke-linecap="round"/><g fill="#7b47a6" stroke="#d6b6f0" stroke-width="2"><circle cx="58" cy="176" r="12"/><circle cx="80" cy="180" r="12"/><circle cx="68" cy="198" r="12"/><circle cx="46" cy="196" r="11"/><circle cx="56" cy="216" r="11"/></g><circle cx="126" cy="220" r="24" fill="#d6332d" stroke="#ffb3a6" stroke-width="3"/><path d="M126 196q2-12 12-14" stroke="#5a3b1a" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="rotate(-34 40 140)"><ellipse cx="40" cy="140" rx="15" ry="40" fill="#f6c84a" stroke="#fff0b0" stroke-width="3"/><path d="M40 100c-26 18-26 58-8 78 0-30 0-56 8-78Z" fill="#8fae3a"/><path d="M40 100c26 18 26 58 8 78 0-30 0-56-8-78Z" fill="#7a9a2e"/></g><path transform="translate(170 286) rotate(200) scale(0.42) translate(-50 -100)" d="M50 0 L58 22 L72 14 L68 34 L92 30 L80 48 L98 58 L74 64 L80 82 L56 72 L54 100 L46 100 L44 72 L20 82 L26 64 L2 58 L20 48 L8 30 L32 34 L28 14 L42 22 Z" fill="#c8362f" stroke="#ffe0a3" stroke-width="4"/><path transform="translate(28 292) rotate(160) scale(0.36) translate(-50 -100)" d="M50 0 L58 22 L72 14 L68 34 L92 30 L80 48 L98 58 L74 64 L80 82 L56 72 L54 100 L46 100 L44 72 L20 82 L26 64 L2 58 L20 48 L8 30 L32 34 L28 14 L42 22 Z" fill="#f7b84a" stroke="#ffe0a3" stroke-width="4"/>`);

  // New Year: a gold alarm clock a minute before midnight, wearing a party
  // hat, and a bottle of bubbly popping its cork.
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = i * Math.PI / 6;
    const r1 = i % 3 === 0 ? 62 : 68, r2 = 76;
    return `<path d="M${(150 + Math.sin(a) * r1).toFixed(1)} ${(186 - Math.cos(a) * r1).toFixed(1)}L${(150 + Math.sin(a) * r2).toFixed(1)} ${(186 - Math.cos(a) * r2).toFixed(1)}" stroke="#4a3a6e" stroke-width="${i % 3 === 0 ? 6 : 3.5}" stroke-linecap="round"/>`;
  }).join('');
  const clock = svg(`${sparkles}<ellipse cx="150" cy="294" rx="100" ry="12" fill="#0a0820" opacity=".5"/><path d="M98 264 78 292M202 264l20 28" stroke="#c99a2e" stroke-width="13" stroke-linecap="round"/><circle cx="84" cy="98" r="30" fill="#ffd166" stroke="#fff1b8" stroke-width="3"/><circle cx="216" cy="98" r="30" fill="#ffd166" stroke="#fff1b8" stroke-width="3"/><circle cx="150" cy="186" r="98" fill="#f2b94a" stroke="#fff1b8" stroke-width="4"/><circle cx="150" cy="186" r="82" fill="#fffaf0" stroke="#c99a2e" stroke-width="4"/>${ticks}<path d="M150 186V124" stroke="#261d38" stroke-width="9" stroke-linecap="round"/><path d="m150 186-9-74" stroke="#261d38" stroke-width="5.5" stroke-linecap="round"/><circle cx="150" cy="186" r="9" fill="#ff5ca8" stroke="#261d38" stroke-width="3"/><path d="m150 30 26 62h-52Z" fill="#b48cff" stroke="#e7d9ff" stroke-width="3"/><path d="M137 62h26M131 78h38" stroke="#ffd166" stroke-width="5"/><circle cx="150" cy="28" r="10" fill="#ff5ca8" stroke="#ffc2e0" stroke-width="3"/>`);
  const bubbly = svg(`${sparkles}<ellipse cx="150" cy="294" rx="104" ry="12" fill="#0a0820" opacity=".5"/><g transform="rotate(-18 150 200)"><path d="M126 290q-8 0-8-10V172q0-30 20-46V80h24v46q20 16 20 46v108q0 10-8 10Z" fill="#1f7a55" stroke="#8ff0c4" stroke-width="3"/><path d="M134 62h32v46h-32Z" fill="#ffd166" stroke="#fff1b8" stroke-width="3"/><rect x="122" y="192" width="56" height="54" rx="8" fill="#fffaf0" stroke="#ffd166" stroke-width="3"/><path d="m150 204 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" fill="#ffc84a"/><path d="M128 150q6-14 14-18" stroke="#c6ffe6" stroke-width="5" stroke-linecap="round" opacity=".7"/></g><ellipse cx="64" cy="30" rx="13" ry="9" fill="#d9a86a" stroke="#fff1b8" stroke-width="3" transform="rotate(-30 64 30)"/><g fill="#fff6d6" stroke="#ffe08a" stroke-width="2"><circle cx="96" cy="54" r="9"/><circle cx="80" cy="70" r="6"/><circle cx="110" cy="38" r="6"/><circle cx="74" cy="48" r="4"/><circle cx="92" cy="30" r="4"/></g><g><rect x="196" y="54" width="10" height="20" rx="2" fill="#ff5ca8" transform="rotate(24 201 64)"/><rect x="232" y="98" width="10" height="20" rx="2" fill="#2ec6ff" transform="rotate(-30 237 108)"/><rect x="40" y="110" width="10" height="20" rx="2" fill="#ffd166" transform="rotate(40 45 120)"/><rect x="226" y="40" width="9" height="18" rx="2" fill="#b48cff" transform="rotate(-12 230 49)"/></g><path d="M236 186h40l-6 44q-3 18-14 18t-14-18Z" fill="#ffd166" stroke="#fff1b8" stroke-width="3" opacity=".95"/><path d="M256 248v34m-16 2h32" stroke="#e8e8f6" stroke-width="5" stroke-linecap="round"/><g fill="#fff" opacity=".8"><circle cx="250" cy="206" r="3"/><circle cx="262" cy="220" r="2.5"/></g>`);

  const artwork = {
    crystal: { left: '', right: '' },
    halloween: { left: pumpkin, right: gengar },
    christmas: { left: tree, right: winterBall },
    birthday: { left: cake, right: partyBall },
    thanksgiving: { left: turkey, right: cornucopia },
    newyear: { left: clock, right: bubbly }
  };
  const faviconPaths = {
    crystal: 'favicon-original.svg', halloween: 'favicon-halloween.svg',
    christmas: 'favicon-christmas.svg', birthday: 'favicon-birthday.svg',
    thanksgiving: 'favicon-thanksgiving.svg', newyear: 'favicon-newyear.svg'
  };

  function init() {
    const header = document.querySelector('header');
    if (!header) return;
    const scene = document.createElement('div');
    scene.id = 'pbm-scene';
    scene.setAttribute('aria-hidden', 'true');
    scene.innerHTML = '<div class="pbm-sky"></div><div class="pbm-orbit"></div><div class="pbm-stars"></div><div class="pbm-art pbm-left"></div><div class="pbm-art pbm-right"></div>';
    document.body.insertBefore(scene, document.body.firstChild);

    // A small, deterministic constellation. No per-frame JS and no randomness
    // on refresh: mobile visitors get the same still illustration every time.
    const stars = scene.querySelector('.pbm-stars');
    for (let i = 0; i < 12; i++) {
      const star = document.createElement('i');
      star.className = 'pbm-star';
      star.style.cssText = `left:${(i * 37.7 + 13) % 97}%;top:${(i * 19.9 + 9) % 76}%;--delay:-${i % 5}s`;
      stars.appendChild(star);
    }
    let last = '';
    function update() {
      const key = document.documentElement.getAttribute('data-theme') || 'crystal';
      const theme = Object.prototype.hasOwnProperty.call(artwork, key) ? key : 'crystal';
      if (theme === last) return;
      last = theme;
      const link = document.querySelector('link[rel="icon"]');
      if (link && link.getAttribute('href') !== faviconPaths[theme]) {
        link.setAttribute('type', 'image/svg+xml');
        link.setAttribute('href', faviconPaths[theme]);
      }
      scene.querySelector('.pbm-left').innerHTML = artwork[theme].left;
      scene.querySelector('.pbm-right').innerHTML = artwork[theme].right;
      scene.dataset.season = theme;
    }
    new MutationObserver(update).observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-theme']
    });
    update();
    const pause = () => scene.toggleAttribute('data-paused', document.hidden);
    document.addEventListener('visibilitychange', pause);
    pause();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
