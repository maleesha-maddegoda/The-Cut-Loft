(() => {
  const WA_NUMBER = '94705119009';
  const waUrl = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  // WhatsApp links
  document.querySelectorAll('.wa-link').forEach((a) => {
    const service = a.dataset.service;
    a.href = waUrl(service
      ? `Hi The Cut Loft, I'd like to book a ${service}.`
      : "Hi The Cut Loft, I'd like to make an enquiry / booking.");
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  const loader = document.getElementById('loader');
  const site = document.getElementById('site');
  const enterBtn = document.getElementById('enterBtn');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showSite() {
    site.classList.add('visible');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
    initReveal();
  }

  // ----- Scissor cut transition -----
  // 1) scissors snip across the middle of the screen leaving a cut line
  // 2) the screen splits into two halves that slide apart, revealing home
  function cutScreen() {
    const W = innerWidth, H = innerHeight;
    const content = loader.querySelector('.loader-content');
    const bg = loader.querySelector('.loader-bg');

    // Build two halves from clones of the loader (frozen, no replayed animations)
    const bgTransform = getComputedStyle(bg).transform;
    const makeHalf = (clip) => {
      const h = document.createElement('div');
      h.className = 'cut-half';
      h.style.clipPath = clip;
      const b = bg.cloneNode(true);
      b.style.animation = 'none';
      b.style.transform = bgTransform === 'none' ? '' : bgTransform;
      const c = content.cloneNode(true);
      c.removeAttribute('id');
      c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      c.querySelectorAll('*').forEach((n) => { n.style.animation = 'none'; n.style.opacity = 1; n.style.transform = 'none'; });
      c.style.visibility = 'visible';
      h.append(b, c);
      return h;
    };
    const top = makeHalf('inset(0 0 50% 0)');
    const bottom = makeHalf('inset(50% 0 0 0)');
    loader.append(top, bottom);
    content.style.visibility = 'hidden';
    bg.style.visibility = 'hidden';
    loader.style.background = 'transparent';

    // cut line + scissors
    const line = document.createElement('div');
    line.className = 'cut-line';
    const cutter = document.createElement('div');
    cutter.className = 'cutter';
    cutter.innerHTML = `<svg viewBox="0 0 64 32" aria-hidden="true">
      <g class="blade a"><path d="M24 16 L62 13"/><circle cx="9" cy="7" r="6"/><path d="M13 11 L24 16"/></g>
      <g class="blade b"><path d="M24 16 L62 19"/><circle cx="9" cy="25" r="6"/><path d="M13 21 L24 16"/></g>
      <circle class="pivot" cx="24" cy="16" r="2"/></svg>`;
    loader.append(line, cutter);

    const snipDur = Math.round(Math.min(1500, Math.max(900, W * 1.1)));
    const size = cutter.offsetWidth || 96;
    const ease = 'cubic-bezier(.45,.05,.55,.95)';
    const opts = { duration: snipDur, easing: ease, fill: 'forwards' };

    cutter.animate([{ transform: `translate(${-size}px,-50%)` }, { transform: `translate(${W}px,-50%)` }], opts);
    line.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], opts);

    // slide halves apart after the cut
    setTimeout(() => {
      showSite();
      const dur = 900;
      const slide = { duration: dur, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' };
      top.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-H / 2 - 4}px)` }], slide);
      const last = bottom.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${H / 2 + 4}px)` }], slide);
      line.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards' });
      cutter.remove();
      last.onfinish = () => loader.remove();
    }, snipDur + 120);
  }

  enterBtn.addEventListener('click', () => {
    enterBtn.disabled = true;
    if (reduced) {
      loader.style.transition = 'opacity .4s';
      loader.style.opacity = 0;
      showSite();
      setTimeout(() => loader.remove(), 400);
      return;
    }
    cutScreen();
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
