/* «Жорик» concept. No libraries: snow on canvas, a sign that switches on, eyes that follow your finger, hand-drawn pets that draw themselves. */
(() => {
  const d = document;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];

  /* ---------- hand-drawn pets (200 × 200), s = line, w = white body, f = ink, o = orange ---------- */
  const heart = (x, y) => `<path class="o h" d="M${x} ${y} c-4 -8 -16 -4 -12 6 l12 12 l12 -12 c4 -10 -8 -14 -12 -6 z"/>`;
  const DOO = {
    cat: `<path class="s w" d="M62 120 C58 94 63 76 70 58 L87 79 C95 75 105 75 113 79 L130 58 C137 76 142 94 138 120 C134 142 118 152 100 152 C82 152 66 142 62 120 Z"/>
      <path class="s" d="M70 144 C64 158 62 170 62 182 M130 144 C136 158 138 170 138 182"/>
      <path class="s" d="M76 124 L54 120 M76 131 L55 135 M124 124 L146 120 M124 131 L145 135"/>
      <path class="s" d="M100 125 C99 131 93 132 91 128 M100 125 C101 131 107 132 109 128"/>
      <ellipse class="f" cx="86" cy="108" rx="4" ry="6"/><ellipse class="f" cx="114" cy="108" rx="4" ry="6"/><path class="f" d="M95 117 L105 117 L100 124 Z"/>${heart(156, 62)}`,
    dog: `<path class="s w" d="M74 86 C76 66 88 58 100 58 C112 58 124 66 126 86 L128 118 C128 140 116 152 100 152 C84 152 72 140 72 118 Z"/>
      <path class="s w" d="M78 70 C60 64 48 92 52 118 C56 128 68 122 73 104 Z"/><path class="s w" d="M122 70 C140 64 152 92 148 118 C144 128 132 122 127 104 Z"/>
      <path class="s" d="M100 126 L100 133 M100 133 C96 139 89 138 87 133 M100 133 C104 139 111 138 113 133"/>
      <path class="s" d="M76 146 C72 160 70 172 70 184 M124 146 C128 160 130 172 130 184"/>
      <ellipse class="f" cx="88" cy="102" rx="4" ry="6"/><ellipse class="f" cx="112" cy="102" rx="4" ry="6"/><ellipse class="f" cx="100" cy="121" rx="8" ry="5.5"/>
      <path class="o" d="M95 137 C95 148 105 148 105 137 Z"/>${heart(156, 58)}`,
    hamster: `<path class="s w" d="M56 156 C50 118 68 86 100 86 C132 86 150 118 144 156 C130 164 70 164 56 156 Z"/>
      <circle class="s w" cx="74" cy="92" r="10"/><circle class="s w" cx="126" cy="92" r="10"/>
      <path class="s" d="M88 146 C88 154 96 154 96 146 M104 146 C104 154 112 154 112 146"/>
      <path class="s" d="M84 127 L64 124 M116 127 L136 124"/>
      <ellipse class="f" cx="88" cy="114" rx="4" ry="5.5"/><ellipse class="f" cx="112" cy="114" rx="4" ry="5.5"/><ellipse class="f" cx="100" cy="124" rx="4" ry="3"/>
      <circle class="o" cx="76" cy="134" r="7"/><circle class="o" cx="124" cy="134" r="7"/>${heart(156, 70)}`,
    parrot: `<path class="s w" d="M100 58 C122 58 134 78 130 104 C126 128 114 148 106 170 L96 170 C90 148 76 128 74 104 C72 84 82 58 100 58 Z"/>
      <path class="s o" d="M77 80 C63 82 63 100 77 100 Z"/>
      <path class="s" d="M112 94 C130 106 128 132 112 146"/><path class="s" d="M98 170 L92 190 M106 170 L110 190"/>
      <circle class="f" cx="93" cy="78" r="5"/>${heart(152, 62)}`,
    fish: `<path class="s w" d="M44 104 C66 74 118 72 140 104 C118 136 66 134 44 104 Z"/><path class="s w" d="M140 104 L164 84 L162 124 Z"/>
      <path class="s" d="M84 88 C90 98 90 110 84 120"/><path class="s" d="M96 79 C104 67 118 69 122 81"/>
      <circle class="s" cx="40" cy="70" r="5"/><circle class="s" cx="30" cy="52" r="7"/><circle class="s" cx="44" cy="36" r="4"/>
      <circle class="f" cx="66" cy="100" r="5"/>`,
    pig: `<path class="s w" d="M112 74 L124 50 L138 78"/><path class="s w" d="M44 112 C44 82 72 66 104 66 C136 66 158 84 158 110 C158 136 136 150 104 150 C72 150 44 138 44 112 Z"/>
      <path class="s w" d="M82 75 L88 52 L104 68"/><ellipse class="s w" cx="160" cy="110" rx="10" ry="14"/>
      <circle class="f" cx="158" cy="105" r="2.6"/><circle class="f" cx="158" cy="115" r="2.6"/><circle class="f" cx="132" cy="94" r="5"/>
      <path class="s" d="M74 146 L74 164 M94 150 L94 166 M120 150 L120 166 M140 144 L140 160"/>
      <path class="s" d="M44 106 C32 102 34 88 44 92"/><path class="s" d="M92 73 L116 73"/>
      <g class="coin"><circle class="s o" cx="104" cy="36" r="15"/><text x="104" y="43" text-anchor="middle" style="font:900 19px Nunito,sans-serif;fill:#161618">₽</text></g>`
  };
  const doodle = (k, extra = '') => `<svg class="doo" viewBox="0 0 200 200" ${extra}>${DOO[k]}</svg>`;
  const prep = root => root.querySelectorAll('.doo .s').forEach(p => p.setAttribute('pathLength', '1'));

  /* badges: white ring with «ЖОРИК РЕКОМЕНДУЕТ», orange middle, the pet drawn inside */
  $$('[data-doodle]').forEach((el, i) => {
    const id = 'rg' + i;
    el.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="${id}" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"/></defs>
      <circle cx="100" cy="100" r="97" fill="#fff" stroke="#161618" stroke-width="4"/>
      <g class="rot"><text class="ringt"><textPath href="#${id}">ЖОРИК РЕКОМЕНДУЕТ • ЖОРИК РЕКОМЕНДУЕТ •</textPath></text></g>
      <circle cx="100" cy="100" r="64" fill="#FFA21A" stroke="#161618" stroke-width="4"/>
      <g transform="translate(36 36) scale(.64)">${doodle(el.dataset.doodle, 'width="200" height="200"')}</g></svg>`;
    prep(el);
  });
  $$('[data-doodle-inline]').forEach(g => { g.innerHTML = `<g transform="translate(66 62) scale(.84)">${doodle(g.dataset.doodleInline, 'width="200" height="200"')}</g>`; prep(g); });

  /* ---------- who: brands seen in their own posts ---------- */
  const PETS = {
    cat: ['Кошкам', ['Monge', 'Felix', 'Club 4 Paws', 'Wanpy', 'Carnilove', 'Optimeal', 'PreVital', 'Мяу!', 'GimCat', 'Dr.Vet Multivet']],
    dog: ['Собакам', ['Pedigree', 'Brit Care', 'Royal Canin', 'Dog Fest', 'Dr.Vet Multivet', 'AnimAll — воск для лап']],
    rodent: ['Грызунам', ['Природа «Колосок»', 'домики и клетки']],
    bird: ['Птицам', ['Vitapol Karmeo', 'Vitapol Smakers', 'Природа «Колосок»']],
    fish: ['Рыбкам', ['Природа «Акваплант»']]
  };
  const shelf = $('[data-shelf]'), stitle = $('[data-shelf-title]');
  function pick(btn) {
    $$('.badge').forEach(b => b.setAttribute('aria-selected', b === btn));
    const [name, list] = PETS[btn.dataset.pet];
    stitle.textContent = name + ':';
    shelf.innerHTML = list.map((t, i) => `<li style="--i:${i}">${t}</li>`).join('');
    if (!reduce) { btn.classList.remove('hop'); void btn.offsetWidth; btn.classList.add('hop'); }
  }
  $$('.badge').forEach(b => b.addEventListener('click', () => pick(b)));
  pick($('.badge'));

  /* ---------- clients wall ---------- */
  const POL = [['cat', '#FFE3B8', 'мяу', -4], ['dog', '#CFE6FF', 'гав!', 3], ['parrot', '#DDF2C8', 'чик-чирик', -2], ['hamster', '#FFD3C4', 'пи-пи', 4],
    ['fish', '#CFE6FF', 'буль', 2], ['cat', '#FFA21A', 'кот-привереда', -3], ['dog', '#FFE3B8', 'тяф', 5], ['cat', '#DDF2C8', 'мур', -5]];
  const wall = $('[data-wall]');
  wall.innerHTML = POL.map(([k, bg, cap, r], i) => `<figure class="pol" style="--r:${r}deg;--i:${i % 4};--bg:${bg}"><div class="ph">${doodle(k, 'aria-hidden="true"')}</div><figcaption>${cap}</figcaption></figure>`).join('');
  prep(wall);
  $$('.pol').forEach(p => p.addEventListener('click', () => { if (reduce) return; p.classList.remove('swing'); void p.offsetWidth; p.classList.add('swing'); }));

  /* ---------- shops + live open status (Tiraspol = Chișinău time) ---------- */
  // west → east, same order as the pins on the drawn map
  const SHOPS = [
    ['Орион', 'ул. К. Либкнехта, 160/1', 'ТР «Променад»', 'Зоомагазин «Жорик» р-н Орион, Тирасполь'],
    ['Вара', 'ул. К. Либкнехта, 256', 'напротив «Шерифа»', 'Зоомагазин «Жорик» р-н Вара, Тирасполь'],
    ['Балка', 'ул. Юности, 55/1', 'р-н «30-й»', 'Зоомагазин «Жорик» р-н Балка, Тирасполь']];
  const route = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const PH = ['orion', 'vara', 'balka-s']; // owner photos from their Google Maps pages
  $('[data-shops]').innerHTML = SHOPS.map(([n, a, near, q], i) => `<li><span class="ph"><img src="img/${PH[i]}.webp" alt="Магазин «Жорик», ${n}" width="480" height="640" loading="lazy" decoding="async"><span class="n">${i + 1}</span></span><div class="tx"><h3>${n}</h3><p>${a} · ${near}</p><a href="${route(q)}" target="_blank" rel="noopener">маршрут ↗</a></div></li>`).join('');
  // the Google map is heavy: load it only when the visitor gets close
  const gm = $('.gmap iframe');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { gm.src = innerWidth >= 700 ? gm.dataset.src.replace('z=12', 'z=13') : gm.dataset.src; o.disconnect(); } }, { rootMargin: '500px 0px' }).observe(gm);
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Chisinau', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function status() {
    const p = fmt.formatToParts(new Date()), g = t => p.find(x => x.type === t).value;
    const sun = g('weekday') === 'Sun', t = +g('hour') * 60 + +g('minute'), close = sun ? 18 : 19;
    const open = t >= 540 && t < close * 60;
    const txt = open ? `Открыто до ${close}:00` : t < 540 ? 'Откроемся в 9:00' : 'Откроемся завтра в 9:00';
    $$('[data-status],[data-st]').forEach(el => { el.textContent = txt; el.classList.toggle('open', open); });
  }
  status(); setInterval(status, 60000);

  /* ---------- draw-in on scroll ---------- */
  const dio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('drawn'); dio.unobserve(e.target); } }), { threshold: .3 });
  $$('.badges, .stamp, .pol, .mapwrap').forEach(el => reduce ? el.classList.add('drawn') : dio.observe(el));

  /* ---------- header + liquid glass bar ---------- */
  const top = $('.top'), bar = $('.bar'), night = $('#night'), drop = $('.drop');
  const tabs = { who: $('[data-tab=who]'), call: $('[data-tab=call]'), shops: $('[data-tab=shops]') };
  let cur = '';
  function moveDrop(k) {
    if (k === cur) return; cur = k;
    if (!k || k === 'call') { drop.style.opacity = 0; return; }        // «Позвонить» is already orange
    const a = tabs[k], br = bar.getBoundingClientRect(), r = a.getBoundingClientRect();
    drop.style.width = r.width + 'px'; drop.style.transform = `translateX(${r.left - br.left}px)`; drop.style.opacity = 1;
    if (!reduce) { drop.classList.remove('squish'); void drop.offsetWidth; drop.classList.add('squish'); }
  }
  const DARK = ['night', 'clients'];
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const h = night.offsetHeight; top.classList.toggle('solid', scrollY > h * .55); bar.classList.toggle('show', scrollY > h * .35);
      // what is under the glass? adapt the text colour like iOS does
      const y = innerHeight - 40, under = d.elementsFromPoint(innerWidth / 2, y).find(el => !bar.contains(el) && el.closest('section,footer'));
      const sec = under && under.closest('section,footer');
      bar.classList.toggle('dark', !sec || sec.tagName === 'FOOTER' || DARK.includes(sec.id));
      // which part of the page are we in?
      const mid = innerHeight * .45, inS = id => { const r = d.getElementById(id).getBoundingClientRect(); return r.top < mid && r.bottom > mid; };
      moveDrop(inS('shops') ? 'shops' : inS('who') ? 'who' : '');
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { cur = '#'; onScroll(); }); onScroll();
  Object.entries(tabs).forEach(([k, a]) => a.addEventListener('click', () => { cur = '#'; moveDrop(k); }));

  /* text on a circle: spread the letters so the ring closes exactly */
  function fitRings() {
    $$('textPath').forEach(tp => {
      const path = d.getElementById(tp.getAttribute('href').slice(1)), t = tp.parentNode;
      t.style.letterSpacing = '0px';
      const L = path.getTotalLength(), len = t.getComputedTextLength(), n = tp.textContent.length;
      t.style.letterSpacing = ((L - len) / n).toFixed(2) + 'px';
    });
  }
  (d.fonts ? d.fonts.ready : Promise.resolve()).then(fitRings);

  /* ---------- the sign switches on ---------- */
  const turnOn = () => { if (reduce) { night.classList.add('on'); return; } night.classList.add('flick'); setTimeout(() => { night.classList.add('on'); night.classList.remove('flick'); }, 1100); };
  (d.fonts ? Promise.race([d.fonts.load('900 40px Nunito'), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).then(() => setTimeout(turnOn, reduce ? 0 : 450));

  /* Zhorik's black discs on the real sign: a light glint on each slides toward your finger, like he's looking at you */
  const shot = $('#shot'), glints = $$('[data-g]'), G0 = glints.map(c => [+c.getAttribute('cx'), +c.getAttribute('cy')]);
  let lookX = 0, lookY = 0, tx = 0, ty = 0, lastMove = 0;
  function signCenter() {   // the sign's centre on screen, honouring the slice crop of the SVG
    const r = shot.getBoundingClientRect(), s = Math.max(r.width / 1024, r.height / 1536), ox = (r.width - 1024 * s) / 2;
    return [r.left + ox + 480 * s, r.top + 300 * s];
  }
  function lookAt(cx, cy) {
    const [ex, ey] = signCenter(), dx = cx - ex, dy = cy - ey, m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 220);
    tx = dx / m * k; ty = dy / m * k; lastMove = performance.now();
  }
  if (!reduce) {
    addEventListener('pointermove', e => lookAt(e.clientX, e.clientY), { passive: true });
    addEventListener('touchstart', e => { const t = e.touches[0]; if (t) lookAt(t.clientX, t.clientY); }, { passive: true });
    addEventListener('touchmove', e => { const t = e.touches[0]; if (t) lookAt(t.clientX, t.clientY); }, { passive: true });
    let nextIdle = 0, heroOn = true;
    new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; }).observe(night);
    (function tick(now) {
      if (heroOn) {
        if (now - lastMove > 2500 && now > nextIdle) { const a = Math.random() * Math.PI * 2, k = .3 + Math.random() * .7; tx = Math.cos(a) * k; ty = Math.sin(a) * k * .7; nextIdle = now + 1400 + Math.random() * 1800; }
        lookX += (tx - lookX) * .12; lookY += (ty - lookY) * .12;
        glints.forEach((c, i) => { c.setAttribute('cx', (G0[i][0] + lookX * 11).toFixed(1)); c.setAttribute('cy', (G0[i][1] + lookY * 10).toFixed(1)); });
      }
      requestAnimationFrame(tick);
    })(performance.now());
  }
  /* tap the sign: «Гав!» */
  const woof = $('.woof');
  $('.signhit').addEventListener('click', () => { woof.classList.remove('say'); void woof.getBBox(); requestAnimationFrame(() => woof.classList.add('say')); });

  /* ---------- weather over the photo: winter snow, autumn rain + leaves, summer fireflies. The finger pushes it all ---------- */
  const IMG = { winter: 'img/balka.webp', autumn: 'img/balka-autumn.webp', summer: 'img/balka-summer.webp' };
  const ALT = { winter: 'идёт снег', autumn: 'осенний дождь', summer: 'летний вечер' };
  const cv = $('#snow'), ctx = cv.getContext('2d'), photo = $('.photo');
  let W, H, dpr, mode = d.documentElement.dataset.season || 'winter', flakes = [], leaves = [], rain = [], flies = [], px = -1e4, py = -1e4, fxOn = true;
  const sprite = (s, f) => { const c = d.createElement('canvas'); c.width = c.height = s; f(c.getContext('2d'), s); return c; };
  const LEAF = ['#F6A623', '#E8711C', '#DDA83A', '#C4561B'].map(col => sprite(48, g => {
    g.translate(24, 24); g.fillStyle = col; g.beginPath(); g.moveTo(0, -21); g.bezierCurveTo(14, -12, 14, 9, 0, 21); g.bezierCurveTo(-14, 9, -14, -12, 0, -21); g.fill();
    g.strokeStyle = 'rgba(80,35,0,.45)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -17); g.lineTo(0, 23); g.stroke();
  }));
  const FLY = sprite(32, (g, s) => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,246,190,1)'); r.addColorStop(.22, 'rgba(255,214,90,.75)'); r.addColorStop(1, 'rgba(255,190,60,0)'); g.fillStyle = r; g.fillRect(0, 0, s, s); });
  const R = Math.random;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = night.clientWidth; H = night.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const A = W * H;
    flakes = []; leaves = []; rain = []; flies = [];
    if (mode === 'winter') flakes = Array.from({ length: reduce ? 40 : Math.min(150, Math.round(A / 7000)) }, () => ({ x: R() * W, y: R() * H, r: .8 + R() * 2.4, vy: .3 + R() * .8, ph: R() * 6.3, vx: 0 }));
    if (mode === 'autumn') {
      leaves = Array.from({ length: reduce ? 8 : Math.min(24, Math.round(A / 24000)) }, () => ({ x: R() * W, y: R() * H, s: 8 + R() * 8, rot: R() * 6.3, vr: (R() - .5) * .05, vy: .55 + R() * .8, ph: R() * 6.3, fl: R() * 6.3, vfl: .03 + R() * .05, c: R() * 4 | 0, vx: 0 }));
      rain = reduce ? [] : Array.from({ length: Math.min(110, Math.round(A / 8000)) }, () => ({ x: R() * W * 1.2, y: R() * H, l: 10 + R() * 16, v: 10 + R() * 7 }));
    }
    if (mode === 'summer') flies = Array.from({ length: reduce ? 14 : Math.min(34, Math.round(A / 15000)) }, () => ({ x: R() * W, y: H * (.2 + R() * .75), vx: 0, vy: 0, ph: R() * 6.3, sp: .6 + R() * .9, s: 12 + R() * 14 }));
  }
  function push(p, rad, soft) {     // the finger blows things aside
    const dx = p.x - px, dy = p.y - py, dd = dx * dx + dy * dy;
    if (dd < rad * rad) { const k = (1 - Math.sqrt(dd) / rad) * .9; p.vx += dx / rad * k; if (soft) p.vy += dy / rad * k * .5; else p.y += dy / rad * k; }
  }
  function draw(t, move) {
    ctx.clearRect(0, 0, W, H);
    if (flakes.length) {
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath();
      for (const f of flakes) {
        if (move) {
          push(f, 80); f.vx *= .94; f.x += Math.sin(t * .001 + f.ph) * .35 + f.vx; f.y += f.vy * (f.r * .45 + .5);
          if (f.y > H + 4) { f.y = -4; f.x = R() * W; } if (f.x > W + 4) f.x = -4; if (f.x < -4) f.x = W + 4;
        }
        ctx.moveTo(f.x + f.r, f.y); ctx.arc(f.x, f.y, f.r, 0, 6.283);
      }
      ctx.fill();
    }
    if (rain.length) {
      ctx.strokeStyle = 'rgba(200,214,240,.26)'; ctx.lineWidth = 1; ctx.beginPath();
      for (const r of rain) {
        if (move) { r.y += r.v; r.x -= r.v * .16; if (r.y > H) { r.y = -r.l - R() * 40; r.x = R() * W * 1.2; } }
        ctx.moveTo(r.x, r.y); ctx.lineTo(r.x - r.l * .16, r.y + r.l);
      }
      ctx.stroke();
    }
    for (const f of leaves) {
      if (move) {
        push(f, 90); f.vx *= .95; f.x += Math.sin(t * .0011 + f.ph) * .9 + f.vx; f.y += f.vy; f.rot += f.vr + f.vx * .015; f.fl += f.vfl;
        if (f.y > H + 20) { f.y = -20; f.x = R() * W; } if (f.x > W + 20) f.x = -20; if (f.x < -20) f.x = W + 20;
      }
      const c = Math.cos(f.fl);
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.scale(c * .85 + (c < 0 ? -.15 : .15), 1);
      ctx.drawImage(LEAF[f.c], -f.s, -f.s, f.s * 2, f.s * 2); ctx.restore();
    }
    if (flies.length) {
      ctx.globalCompositeOperation = 'lighter';
      for (const f of flies) {
        if (move) {
          f.vx += (R() - .5) * .07; f.vy += (R() - .5) * .06; push(f, 110, true); f.vx *= .97; f.vy *= .97; f.x += f.vx; f.y += f.vy;
          if (f.x < -20) f.x = W + 20; if (f.x > W + 20) f.x = -20; if (f.y < H * .12) f.vy += .03; if (f.y > H * .98) f.vy -= .03;
        }
        const glow = Math.max(0, Math.sin(t * .0018 * f.sp + f.ph)); ctx.globalAlpha = move ? .12 + .88 * glow * glow : .8;
        ctx.drawImage(FLY, f.x - f.s / 2, f.y - f.s / 2, f.s, f.s);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
  }
  size();
  if (reduce) draw(0, false);
  else {
    new IntersectionObserver(([e]) => { fxOn = e.isIntersecting; }).observe(night);
    night.addEventListener('pointermove', e => { const r = night.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; }, { passive: true });
    night.addEventListener('pointerleave', () => { px = py = -1e4; });
    night.addEventListener('touchmove', e => { const t = e.touches[0], r = night.getBoundingClientRect(); if (t) { px = t.clientX - r.left; py = t.clientY - r.top; } }, { passive: true });
    night.addEventListener('touchend', () => { px = py = -1e4; }, { passive: true });
    (function loop(t) { if (fxOn) draw(t, true); requestAnimationFrame(loop); })(0);
  }
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); if (reduce) draw(0, false); }, 150); });

  /* season switch: the photo fades through the dark, the weather changes, the sign flickers on again */
  const sbtn = $$('.seasons button');
  const mark = s => { sbtn.forEach(b => b.setAttribute('aria-pressed', b.dataset.season === s)); shot.setAttribute('aria-label', `Зоомагазин «Жорик» на Балке вечером, ${ALT[s]}`); };
  mark(mode);
  let busy = false;
  sbtn.forEach(b => b.addEventListener('click', () => {
    const s = b.dataset.season; if (s === mode || busy) return;
    busy = true; mark(s); d.documentElement.dataset.season = s;
    const im = new Image(); im.src = IMG[s];
    photo.classList.add('swap'); cv.classList.add('swap');
    Promise.all([im.decode ? im.decode().catch(() => {}) : Promise.resolve(), new Promise(r => setTimeout(r, reduce ? 0 : 360))]).then(() => {
      $$('#shot .ph-img').forEach(i => i.setAttribute('href', IMG[s]));
      mode = s; size(); if (reduce) draw(0, false);
      night.classList.remove('on'); void night.offsetWidth;
      requestAnimationFrame(() => { photo.classList.remove('swap'); cv.classList.remove('swap'); turnOn(); busy = false; });
    });
  }));
})();
