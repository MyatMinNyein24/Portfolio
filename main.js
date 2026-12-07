/* ============================================================
   Motion + interaction.
   One authored moment (the hero proof being marked up), then
   scroll-triggered motion only where it explains something.
   Everything degrades to a readable, working page.
   ============================================================ */

(() => {
  const root = document.documentElement;
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduce = reduceQuery.matches;
  const hasGsap = typeof window.gsap !== 'undefined';

  /* ---------- header state ---------- */
  const head = document.querySelector('[data-head]');
  const setHead = () => {
    if (!head) return;
    head.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  setHead();
  window.addEventListener('scroll', setHead, { passive: true });

  /* ---------- mobile menu ---------- */
  const menuBtn = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-menu]');

  if (menuBtn && menu) {
    const close = () => {
      menu.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      if (open) {
        close();
      } else {
        menu.hidden = false;
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    });
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        close();
        menuBtn.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) close();
    });
  }

  /* ---------- footer year + real page weight ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- copy email ---------- */
  const copyBtn = document.querySelector('[data-copy]');
  if (copyBtn) {
    const hint = copyBtn.querySelector('[data-copy-hint]');
    const original = hint ? hint.textContent : '';
    let timer;

    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.getAttribute('data-copy');
      let ok = false;
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch (err) {
        const addr = copyBtn.querySelector('.email__addr');
        if (addr) {
          const range = document.createRange();
          range.selectNodeContents(addr);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
          sel.removeAllRanges();
        }
      }
      if (!hint) return;
      hint.textContent = ok ? 'Copied to clipboard' : 'Select and copy';
      hint.classList.add('is-copied');
      copyBtn.classList.add('is-copied');
      clearTimeout(timer);
      timer = setTimeout(() => {
        hint.textContent = original;
        hint.classList.remove('is-copied');
        copyBtn.classList.remove('is-copied');
      }, 2200);
    });
  }

  /* ---------- FAQ accordion (native <details>, animated) ---------- */
  document.querySelectorAll('.faq__item').forEach((item) => {
    const summary = item.querySelector('summary');
    const panel = item.querySelector('.faq__panel');
    if (!summary || !panel) return;

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = item.hasAttribute('open');

      if (!hasGsap) {
        item.toggleAttribute('open');
        return;
      }

      if (isOpen) {
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: reduce ? 0.01 : 0.26,
          ease: 'power2.in',
          onComplete: () => {
            item.removeAttribute('open');
            gsap.set(panel, { clearProps: 'height,opacity,overflow' });
          },
        });
      } else {
        item.setAttribute('open', '');
        gsap.fromTo(
          panel,
          { height: 0, opacity: 0, overflow: 'hidden' },
          {
            height: 'auto',
            opacity: 1,
            duration: reduce ? 0.01 : 0.46,
            ease: 'power3.out',
            clearProps: 'height,overflow',
          }
        );
      }
    });
  });

  /* ---------- no GSAP: everything stays visible and usable ---------- */
  if (!hasGsap) {
    root.classList.remove('motion');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- the one authored moment: mark up the proof ---------- */
  /* The hero is hidden by CSS under .motion only; dropping that class and
     clearing inline props always restores it, whatever happens to the tweens. */
  const heroEls = '.hero__old, .hero__sub, .hero__actions, .hero__meta, .hero__new .l__i';
  const revealHero = () => {
    root.classList.remove('motion');
    gsap.set(heroEls, { clearProps: 'transform,opacity' });
  };

  if (!reduce) {
    const hero = gsap.timeline({
      defaults: { ease: 'power3.out' },
      delay: 0.1,
      onComplete: revealHero,
    });

    hero
      .to('.hero__old', { opacity: 1, duration: 0.5 }, 0)
      .to('.strike', { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 0.3)
      .fromTo(
        '.hero__new .l__i',
        { yPercent: 112 },
        { yPercent: 0, duration: 1.05, ease: 'expo.out', stagger: 0.08 },
        0.42
      )
      .fromTo('.hero__sub', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.78)
      .fromTo('.hero__actions', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.9)
      .fromTo('.hero__meta', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 1.0)
      .to('.mark-rule', { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, 1.0);

    /* if the tab was throttled or a tween was interrupted, never strand the copy */
    window.setTimeout(() => {
      if (root.classList.contains('motion')) revealHero();
    }, 3200);
  } else {
    revealHero();
  }

  /* ---------- the work rises, once ---------- */
  if (!reduce) {
    document.querySelectorAll('.build').forEach((row) => {
      const parts = row.querySelectorAll('[data-rise]');
      if (!parts.length) return;
      gsap.from(parts, {
        y: 38,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: { trigger: row, start: 'top 84%', once: true },
      });
    });
  }

  /* ---------- process rail draws with the reading ---------- */
  const railFill = document.querySelector('[data-rail]');
  if (railFill && !reduce) {
    gsap.fromTo(
      railFill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.steps-wrap',
          start: 'top 72%',
          end: 'bottom 62%',
          scrub: 0.6,
        },
      }
    );
  }

  /* ---------- spec tape ---------- */
  const tape = document.querySelector('[data-tape]');
  if (tape && !reduce) {
    const loop = gsap.to(tape, {
      xPercent: -50,
      duration: 42,
      ease: 'none',
      repeat: -1,
    });

    tape.parentElement.addEventListener('mouseenter', () => loop.timeScale(0));
    tape.parentElement.addEventListener('mouseleave', () => loop.timeScale(1));
    tape.parentElement.addEventListener('focusin', () => loop.timeScale(0));
    tape.parentElement.addEventListener('focusout', () => loop.timeScale(1));

    ScrollTrigger.create({
      trigger: tape,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
    });
  }

  /* ---------- keep triggers honest after fonts and resizes ---------- */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  reduceQuery.addEventListener('change', (e) => {
    if (e.matches) revealHero();
  });
})();
