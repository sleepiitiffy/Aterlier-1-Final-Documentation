/* ==========================================================================
   TRACES OF LIGHT — documentation site
   --------------------------------------------------------------------------
   01  Setup
   02  Atmosphere: bokeh orbs, pointer parallax, ambient drift
   03  Cursor light
   04  Navigation: active section, sliding glow, scrolled state
   05  Reveal on scroll
   06  Images
   07  Video placeholder
   08  Magnetic button
   09  Hero parallax
   ========================================================================== */

(() => {
  'use strict';

  /* 01 — SETUP ----------------------------------------------------------- */

  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const wide = window.matchMedia('(min-width: 861px)');
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* The hero key image bleeds to the right edge of the screen. `100vw`
     includes the scrollbar on Windows and Linux, so publish the real
     scrollbar width and let the CSS subtract it: the image ends exactly at
     the visible edge instead of 15px underneath the scrollbar. */
  const setScrollbarWidth = () => {
    root.style.setProperty('--sbw', `${window.innerWidth - root.clientWidth}px`);
  };
  setScrollbarWidth();
  window.addEventListener('resize', setScrollbarWidth, { passive: true });

  /* 02 — ATMOSPHERE ------------------------------------------------------ */

  /* Big out-of-focus lights. Depth 0 → 1: 1 travels furthest with the
     pointer, 0 barely moves. Colours are separated so they blend in screen
     mode rather than sitting on top of each other as discs. */
  const ORBS = [
    { x: 10, y: 20, size: 52, rgb: '104, 156, 255', alpha: .28, depth: 1.0,  speed: .00030, phase: 0.0 },
    { x: 78, y: 14, size: 40, rgb: '168, 128, 255', alpha: .24, depth: .72,  speed: .00024, phase: 1.9 },
    { x: 88, y: 62, size: 46, rgb: '255, 118, 206', alpha: .20, depth: .55,  speed: .00020, phase: 3.4 },
    { x: 26, y: 74, size: 58, rgb: '86, 206, 255',  alpha: .18, depth: .88,  speed: .00027, phase: 5.1 },
    { x: 56, y: 44, size: 30, rgb: '255, 176, 140', alpha: .15, depth: .40,  speed: .00017, phase: 2.6 },
    { x: 40, y: 6,  size: 22, rgb: '198, 220, 255', alpha: .24, depth: .30,  speed: .00036, phase: 4.2 },
    { x: 66, y: 88, size: 26, rgb: '146, 120, 255', alpha: .18, depth: .64,  speed: .00022, phase: 0.8 },
    { x: 4,  y: 54, size: 20, rgb: '255, 158, 214', alpha: .15, depth: .22,  speed: .00032, phase: 3.0 },
  ];

  const bokeh = document.getElementById('bokeh');
  const orbs = [];

  if (bokeh) {
    for (const spec of ORBS) {
      const el = document.createElement('span');
      el.className = 'orb';
      el.style.cssText = [
        `left:${spec.x}%`,
        `top:${spec.y}%`,
        `width:${spec.size}vmax`,
        `height:${spec.size}vmax`,
        `opacity:${spec.alpha}`,
        `background:radial-gradient(closest-side, rgba(${spec.rgb}, .95), rgba(${spec.rgb}, .34) 42%, transparent 82%)`,
        'filter:blur(18px)',
        'transform:translate(-50%, -50%)',
      ].join(';');
      bokeh.appendChild(el);
      orbs.push({ el, spec, tx: 0, ty: 0 });
    }
  }

  /* Pointer position, 0 → 1 across the viewport. Kept separate from the
     eased values so the loop can follow it smoothly. */
  const pointer = { x: .5, y: .5, tx: .5, ty: .5 };

  finePointer.addEventListener?.('change', (e) => {
    if (!e.matches) { pointer.x = .5; pointer.y = .5; }
  });

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointer.tx = e.clientX / window.innerWidth;
    pointer.ty = e.clientY / window.innerHeight;
  }, { passive: true });

  const cursorLight = document.getElementById('cursorLight');

  let raf = 0;
  let last = performance.now();

  function tick(now) {
    const dt = Math.min(48, now - last);
    last = now;

    pointer.x = lerp(pointer.x, pointer.tx, .055);
    pointer.y = lerp(pointer.y, pointer.ty, .055);

    /* CSS reads these for the veils. */
    root.style.setProperty('--mx', pointer.x.toFixed(4));
    root.style.setProperty('--my', pointer.y.toFixed(4));

    /* Bokeh: pointer parallax + a slow independent wander each. */
    for (const { el, spec } of orbs) {
      const driftX = Math.sin(now * spec.speed + spec.phase) * 58;
      const driftY = Math.cos(now * spec.speed * 1.31 + spec.phase) * 48;
      const px = (pointer.x - .5) * -170 * spec.depth;
      const py = (pointer.y - .5) * -125 * spec.depth;
      el.style.transform =
        `translate(-50%, -50%) translate3d(${(px + driftX).toFixed(2)}px, ${(py + driftY).toFixed(2)}px, 0)`;
      el.style.opacity =
        (spec.alpha * (1 + Math.sin(now * .00028 + spec.phase) * .22)).toFixed(3);
    }

    /* Cursor light follows closer than the background does. */
    if (cursorLight && finePointer.matches && !reduced.matches) {
      const cx = pointer.x * window.innerWidth;
      const cy = pointer.y * window.innerHeight;
      cursorLight.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    }

    raf = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (raf || reduced.matches) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (!raf) return;
    cancelAnimationFrame(raf);
    raf = 0;
  }

  if (!reduced.matches) startLoop();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  reduced.addEventListener?.('change', () => {
    if (reduced.matches) stopLoop();
    else startLoop();
  });

  /* The cursor light only exists on a real pointer. */
  if (cursorLight && finePointer.matches && !reduced.matches) {
    cursorLight.classList.add('is-on');
    window.addEventListener('pointerover', (e) => {
      const hot = e.target.closest?.('a, button, .frame, .cta__btn');
      cursorLight.classList.toggle('is-hot', Boolean(hot));
    }, { passive: true });
    window.addEventListener('pointerdown', () => cursorLight.classList.add('is-hot'));
    window.addEventListener('pointerup', () => cursorLight.classList.remove('is-hot'));
  }

  /* 03 — NAVIGATION ------------------------------------------------------ */

  const nav = document.querySelector('.nav');
  const navGlow = document.getElementById('navGlow');
  const navLinks = [...document.querySelectorAll('.nav__link')];
  const sections = [...document.querySelectorAll('[data-section]')];

  function moveGlow(link) {
    if (!nav || !navGlow || !link) return;
    const a = link.getBoundingClientRect();
    const b = nav.getBoundingClientRect();
    navGlow.style.width = `${a.width}px`;
    navGlow.style.transform = `translate(${a.left - b.left}px, -50%)`;
    navGlow.classList.add('is-on');
  }

  function setActive(id) {
    for (const link of navLinks) {
      const on = link.dataset.nav === id;
      link.toggleAttribute('aria-current', on);
      if (on) {
        link.setAttribute('aria-current', 'true');
        moveGlow(link);
      }
    }
  }

  if (sections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.dataset.section);
      }
    }, { rootMargin: '-46% 0px -46% 0px', threshold: 0 });

    sections.forEach((s) => navObserver.observe(s));
  }

  let scrollTick = false;
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      document.body.classList.toggle('is-scrolled', window.scrollY > 24);
      scrollTick = false;
    });
  }, { passive: true });

  window.addEventListener('resize', () => {
    const current = navLinks.find((l) => l.hasAttribute('aria-current'));
    if (current) moveGlow(current);
  }, { passive: true });

  /* Fonts change the link widths, so place the glow again once they land. */
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      const current = navLinks.find((l) => l.hasAttribute('aria-current'));
      if (current) moveGlow(current);
    });
  }

  /* 04 — REVEAL ON SCROLL ---------------------------------------------- */

  const revealables = [...document.querySelectorAll('.reveal')];

  if (revealables.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: .14 });

    revealables.forEach((el) => revealObserver.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-in'));
  }

  /* 05 — IMAGES --------------------------------------------------------- */

  /* Run this again if you add <img> tags after the page loads. */
  function watchImages(scope = document) {
    for (const img of scope.querySelectorAll('.frame__media img, .tech__media img')) {
      if (img.classList.contains('is-loaded')) continue;
      if (img.complete && img.naturalWidth > 0) img.classList.add('is-loaded');
      else img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
    }
  }
  watchImages();

  /* 06 — VIDEO ---------------------------------------------------------- */

  const video = document.querySelector('[data-video]');

  if (video) {
    const play = video.querySelector('.video__play');
    const notice = video.querySelector('.video__notice');

    play?.addEventListener('click', () => {
      const file = video.querySelector('.video__file');
      const embed = (video.dataset.embed || '').trim();

      /* A local file in the frame wins: the button just starts it and the
         browser's own controls take over. */
      if (file) {
        video.classList.add('is-playing');
        file.play?.().catch(() => {});
        file.focus?.();
        return;
      }

      if (!embed) {
        if (notice) {
          notice.hidden = false;
          notice.animate(
            [{ opacity: 0, transform: 'translate(-50%, 8px)' }, { opacity: 1, transform: 'translate(-50%, 0)' }],
            { duration: 420, easing: 'ease-out' }
          );
        }
        return;
      }

      const iframe = document.createElement('iframe');
      iframe.src = embed + (embed.includes('?') ? '&' : '?') + 'autoplay=1';
      iframe.title = 'Project film';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';

      video.classList.add('is-playing');
      video.appendChild(iframe);
      iframe.focus?.();
    });
  }

  /* 07 — SYSTEM DIAGRAM LIGHTBOX ---------------------------------------- */

  const zoomTrigger = document.querySelector('[data-zoom]');
  const lightbox = document.getElementById('diagram-lightbox');

  if (zoomTrigger && lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox__img');
    const lightboxEmpty = lightbox.querySelector('.lightbox__empty');
    const lightboxClose = lightbox.querySelector('[data-close]');

    zoomTrigger.addEventListener('click', (e) => {
      e.preventDefault();

      const thumb = zoomTrigger.querySelector('.tech__media img');
      const src = thumb && (thumb.currentSrc || thumb.getAttribute('src'));
      const broken = Boolean(thumb && thumb.complete && thumb.naturalWidth === 0);
      const hasImage = Boolean(src) && !broken;

      lightbox.classList.toggle('has-image', hasImage);

      if (hasImage) {
        lightboxImg.src = src;
        lightboxImg.alt = thumb.alt || '';
        lightboxImg.hidden = false;
        lightboxEmpty.hidden = true;
      } else {
        lightboxImg.removeAttribute('src');
        lightboxImg.hidden = true;
        lightboxEmpty.hidden = false;
      }

      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');

      lightboxClose?.focus();
    });

    /* Closing by button, backdrop or Escape all go through here, so the
       enlarged state and the scroll position are reset every time. */
    function closeLightbox() {
      lightbox.classList.remove('has-image');
      const media = lightbox.querySelector('.lightbox__media');
      media.scrollLeft = 0;
      media.scrollTop = 0;

      if (typeof lightbox.close === 'function') lightbox.close();
      else lightbox.removeAttribute('open');

      zoomTrigger.focus();
    }

    lightboxClose?.addEventListener('click', closeLightbox);

    /* A click on the dark area outside the box lands on the dialog itself. */
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    /* Escape: take over the browser's cancel so the reset always runs. */
    lightbox.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeLightbox();
    });
  }

  /* 08 — MAGNETIC BUTTON ------------------------------------------------ */

  const magnetic = document.querySelector('.cta__btn');

  if (magnetic && finePointer.matches && !reduced.matches) {
    const strength = 10;

    magnetic.addEventListener('pointermove', (e) => {
      const r = magnetic.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      magnetic.style.setProperty('--mtx', `${clamp(dx * strength, -strength, strength).toFixed(2)}px`);
      magnetic.style.setProperty('--mty', `${clamp(dy * strength * .6, -6, 6).toFixed(2)}px`);
    });

    magnetic.addEventListener('pointerleave', () => {
      magnetic.style.setProperty('--mtx', '0px');
      magnetic.style.setProperty('--mty', '0px');
    });
  }

  /* 09 — HERO MORPH ----------------------------------------------------- */

  /* On desktop the hero is taller than the screen and its inner block is
     sticky. While the extra height scrolls past, the title shrinks from
     screen-wide into the left column and the key image comes forward from
     behind it. Everything is a transform, so it stays cheap.

     On phones, and for anyone who asked for reduced motion, the hero is
     simply the still layout and none of this runs. */

  const hero = document.querySelector('.hero');
  const heroSticky = document.querySelector('.hero__sticky');
  const heroGrid = document.querySelector('.hero__grid');
  const heroTitle = document.querySelector('.hero__title');
  const heroFrame = document.querySelector('.frame--hero');
  const heroLede = document.querySelector('.hero__lede');
  const heroMeta = document.querySelector('.hero__meta');

  const morph = { on: false, s: 1, tx: 0, ty: 0, p: -1 };
  let lastBlur = -1;

  function heroEnabled() {
    return Boolean(hero && heroGrid && heroTitle) && wide.matches && !reduced.matches;
  }

  /* Measure the title at its resting size, then work out the scale and the
     offset that make its inked area span the content width, centred in the
     viewport. Measured from a Range so the side bearings are excluded. */
  function heroMeasure() {
    if (!heroEnabled()) return;

    heroTitle.style.transform = 'none';

    const box = heroGrid.getBoundingClientRect();
    const style = getComputedStyle(heroGrid);
    const padL = parseFloat(style.paddingLeft) || 0;
    const padR = parseFloat(style.paddingRight) || 0;
    const left = box.left + padL;
    const width = Math.max(1, box.width - padL - padR);

    const title = heroTitle.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(heroTitle);
    const ink = range.getBoundingClientRect();

    if (!ink.width || !ink.height) {
      heroTitle.style.transform = '';
      return;
    }

    const s = width / ink.width;
    morph.s = s;
    morph.tx = left - title.left - (ink.left - title.left) * s;
    const stage = heroSticky ? heroSticky.offsetHeight : window.innerHeight;
    morph.ty = (stage - ink.height * s) / 2 - title.top - (ink.top - title.top) * s;
    morph.p = -1; /* force the next update to reapply */

    heroTitle.style.transform = '';
  }

  function heroReset() {
    morph.on = false;
    morph.s = 1;
    morph.tx = 0;
    morph.ty = 0;
    morph.p = -1;
    lastBlur = -1;
    for (const el of [heroTitle, heroFrame, heroLede, heroMeta]) {
      if (!el) continue;
      el.style.transform = '';
      el.style.opacity = '';
      el.style.filter = '';
    }
  }

  function heroUpdate() {
    if (!hero || !heroTitle) return;

    if (!heroEnabled()) {
      if (morph.on) heroReset();
      return;
    }
    if (!morph.on) {
      morph.on = true;
      heroMeasure();
    }

    const rect = hero.getBoundingClientRect();
    const travel = rect.height - (heroSticky ? heroSticky.offsetHeight : window.innerHeight);
    const p = travel > 0 ? clamp(-rect.top / travel, 0, 1) : 0;
    if (p === morph.p) return;
    morph.p = p;

    /* Smoothstep so the start and the end both settle. */
    const eased = p * p * (3 - 2 * p);
    const k = 1 - eased;

    const s = 1 + (morph.s - 1) * k;
    heroTitle.style.transform =
      `translate3d(${(morph.tx * k).toFixed(2)}px, ${(morph.ty * k).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;

    if (heroFrame) {
      heroFrame.style.transform =
        `translate3d(${(-18 * k).toFixed(2)}%, ${(9 * k).toFixed(2)}%, 0) scale(${(1 - .26 * k).toFixed(4)})`;
      heroFrame.style.opacity = (0.16 + .84 * eased).toFixed(3);
      /* Quantise the blur so the layer is re-rastered a handful of times
         rather than on every scroll frame. */
      const blurPx = Math.round(18 * k / 3) * 3;
      if (blurPx !== lastBlur) {
        lastBlur = blurPx;
        heroFrame.style.filter = blurPx > 0 ? `blur(${blurPx}px)` : '';
      }
    }

    const fadeIn = (el, from, to) => {
      if (!el) return;
      const t = clamp((p - from) / (to - from), 0, 1);
      el.style.opacity = t.toFixed(3);
      el.style.transform = `translate3d(0, ${(12 * (1 - t)).toFixed(1)}px, 0)`;
    };

    fadeIn(heroLede, .70, .95);
    fadeIn(heroMeta, .78, .98);
  }

  if (hero) {
    /* Scroll events already arrive at most once per frame, so the morph is
       computed straight away: no rAF queue to miss a beat. */
    window.addEventListener('scroll', heroUpdate, { passive: true });

    window.addEventListener('resize', () => {
      if (morph.on) heroMeasure();
      heroUpdate();
    }, { passive: true });

    /* The first measure depends on the display font being ready. */
    heroUpdate();
    document.fonts?.ready.then(() => {
      if (morph.on) heroMeasure();
      heroUpdate();
    });

    reduced.addEventListener?.('change', () => {
      if (reduced.matches) heroReset();
      else heroUpdate();
    });
  }

  /* 10 — SMOOTH ANCHORS ------------------------------------------------ */

  /* Some browsers ignore scroll-padding for in-page links; this keeps the
     fixed navigation from covering the section heading. */
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY
        - (id === '#top' ? 0 : 96);

      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduced.matches ? 'auto' : 'smooth',
      });
      history.replaceState(null, '', id);
    });
  }
})();
