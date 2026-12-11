(() => {
  const WA_NUMBER = '94762431629';
  const waUrl = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  // WhatsApp links
  document.querySelectorAll('.wa-link').forEach((a) => {
    const service = a.dataset.service;
    a.href = waUrl(service
      ? `Hi Salon D3, I'd like to book a ${service}.`
      : "Hi Salon D3, I'd like to make an enquiry / booking.");
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  const loader = document.getElementById('loader');
  const site = document.getElementById('site');
  const shardsEl = document.getElementById('shards');
  const cracksEl = document.getElementById('cracks');
  const enterBtn = document.getElementById('enterBtn');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showSite() {
    site.classList.add('visible');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
    initReveal();
  }

  // ----- Glass break -----
  function breakGlass(cx, cy) {
    const W = innerWidth, H = innerHeight;
    const COLS = W < 700 ? 6 : 10, ROWS = W < 700 ? 9 : 7;
    const cw = W / COLS, ch = H / ROWS;

    // jittered grid points
    const pts = [];
    for (let r = 0; r <= ROWS; r++) {
      pts[r] = [];
      for (let c = 0; c <= COLS; c++) {
        const edgeX = c === 0 || c === COLS, edgeY = r === 0 || r === ROWS;
        pts[r][c] = [
          c * cw + (edgeX ? 0 : (Math.random() - .5) * cw * .7),
          r * ch + (edgeY ? 0 : (Math.random() - .5) * ch * .7),
        ];
      }
    }

    // hide content, show shards
    loader.querySelector('.loader-content').style.visibility = 'hidden';
    loader.querySelector('.loader-bg').style.visibility = 'hidden';
    loader.style.background = 'transparent';

    // cracks radiating from click
    const NS = 'http://www.w3.org/2000/svg';
    cracksEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const n = 14;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + Math.random() * .3;
      const len = Math.max(W, H) * (.35 + Math.random() * .5);
      const l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', cx); l.setAttribute('y1', cy);
      l.setAttribute('x2', cx + Math.cos(ang) * len); l.setAttribute('y2', cy + Math.sin(ang) * len);
      l.style.strokeDasharray = len; l.style.strokeDashoffset = len;
      l.style.transition = `stroke-dashoffset ${.18 + Math.random() * .12}s ease-out`;
      cracksEl.appendChild(l);
      requestAnimationFrame(() => requestAnimationFrame(() => (l.style.strokeDashoffset = 0)));
    }

    const flash = document.createElement('div');
    flash.className = 'flash';
    loader.appendChild(flash);
    flash.animate([{ opacity: .7 }, { opacity: 0 }], { duration: 400 });

    // build shards (two triangles per cell)
    const shards = [];
    const px = (p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const a = pts[r][c], b = pts[r][c + 1], d = pts[r + 1][c + 1], e = pts[r + 1][c];
        const tris = Math.random() > .5 ? [[a, b, d], [a, d, e]] : [[a, b, e], [b, d, e]];
        tris.forEach((t) => {
          const s = document.createElement('div');
          s.className = 'shard';
          s.style.clipPath = `polygon(${t.map(px).join(',')})`;
          shardsEl.appendChild(s);
          const mx = (t[0][0] + t[1][0] + t[2][0]) / 3, my = (t[0][1] + t[1][1] + t[2][1]) / 3;
          shards.push({ s, mx, my });
        });
      }
    }

    loader.classList.add('shaking');
    showSite(); // home sits underneath

    const maxD = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
    setTimeout(() => {
      let done = 0;
      shards.forEach(({ s, mx, my }) => {
        const dx = mx - cx, dy = my - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const push = 120 + Math.random() * 260;
        const tx = (dx / dist) * push * .6 + (Math.random() - .5) * 120;
        const ty = H * (.5 + Math.random() * .6) + (dy / dist) * push * .3;
        const rot = (Math.random() - .5) * 120;
        const delay = (dist / maxD) * 260 + Math.random() * 80;
        const anim = s.animate([
          { transform: 'translate(0,0) rotate(0deg)', opacity: 1, transformOrigin: `${mx}px ${my}px` },
          { transform: `translate(${tx}px,${ty}px) rotate(${rot}deg)`, opacity: 0, transformOrigin: `${mx}px ${my}px` },
        ], { duration: 1100 + Math.random() * 400, delay, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' });
        anim.onfinish = () => { if (++done === shards.length) loader.remove(); };
      });
      cracksEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
    }, 420);
  }

  enterBtn.addEventListener('click', (e) => {
    enterBtn.disabled = true;
    if (reduced) {
      loader.style.transition = 'opacity .4s';
      loader.style.opacity = 0;
      showSite();
      setTimeout(() => loader.remove(), 400);
      return;
    }
    const r = enterBtn.getBoundingClientRect();
    const cx = e.clientX || r.left + r.width / 2;
    const cy = e.clientY || r.top + r.height / 2;
    breakGlass(cx, cy);
  });

  // ----- Nav -----
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true });
  burger.addEventListener('click', () => { burger.classList.toggle('open'); links.classList.toggle('open'); });
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    burger.classList.remove('open'); links.classList.remove('open');
  }));

  // ----- Bottom nav active state -----
  const bnLinks = document.querySelectorAll('#bottomNav a[data-target]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) bnLinks.forEach((l) => l.classList.toggle('active', l.dataset.target === en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  bnLinks.forEach((l) => { const s = document.getElementById(l.dataset.target); if (s) spy.observe(s); });

  // ----- Reveal on scroll -----
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 90}ms`;
      io.observe(el);
    });
  }
})();
