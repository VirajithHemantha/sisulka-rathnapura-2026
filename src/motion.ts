import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Show one frame of a sprite sheet laid out in a grid. */
const frame = (el: HTMLElement, i: number, cols: number, rows: number) => {
  el.style.backgroundPosition = `${((i % cols) / (cols - 1)) * 100}% ${(Math.floor(i / cols) / (rows - 1)) * 100}%`;
};

/** The road edge is y = 24 - 96t(1-t) in a 100-unit box (see the road path in Transport.tsx). */
const roadY = (t: number) => 24 * (1 - t) ** 2 - 48 * t * (1 - t) + 24 * t * t;

/**
 * All scroll-driven motion for the inner sections. Without it (reduced motion,
 * or if this file fails to load) every section is complete and readable as it stands.
 */
export function initMotion(root: HTMLElement) {
  const live = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)), { rootMargin: '80px' });
  root.querySelectorAll('[data-live]').forEach((el) => live.observe(el));

  // Fetch each section's pictures about a screen before it is reached, on every browser
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    e.target.classList.add('is-near');
    e.target.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((i) => {
      if (i.closest('section, .path') === e.target && !i.closest('.rail li:nth-child(n+3)')) i.loading = 'eager';
    });
  }), { rootMargin: '1000px 0px' });
  root.classList.add('has-motion');
  root.querySelectorAll('section, .path').forEach((el) => near.observe(el));

  const mm = gsap.matchMedia();
  let hero: gsap.core.Timeline | undefined;

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(root);

    // Hero: light, then gold, then the objects around it, then words
    hero = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      .from(q('.hero-light'), { opacity: 0, scale: 0.6, duration: 1.8, ease: 'power2.out' }, 0)
      .from(q('.h-year'), { opacity: 0, y: 70, scale: 0.86, duration: 1.5 }, 0.15)
      .from(q('.h-stack, .h-book'), { opacity: 0, y: 60, duration: 1.1, stagger: 0.12 }, 0.6)
      .from(q('.h-cap'), { opacity: 0, y: -90, rotation: -16, duration: 1.2 }, 0.75)
      .from(q('.h-pencil, .h-compass, .h-sheet-a, .h-sheet-b'), { opacity: 0, scale: 0.7, duration: 1.1, stagger: 0.1 }, 0.9)
      .from(q('.hero .sym'), { opacity: 0, duration: 1.2, stagger: 0.12 }, 1.1)
      .from(q('.hero-logo'), { opacity: 0, duration: 0.9 }, 0.7)
      .from(q('.hero-text .w'), { opacity: 0, y: 22, duration: 0.75, stagger: 0.055 }, 0.95)
      .from(q('.hero-date, .hero-place'), { opacity: 0, y: 16, duration: 0.7, stagger: 0.12 }, 1.7);

    // Depth: objects drift at different speeds
    q('[data-depth]').forEach((el: HTMLElement) => {
      gsap.to(el, { yPercent: 0, y: Number(el.dataset.depth) * 1.6, ease: 'none', scrollTrigger: { trigger: el.closest('section, li'), start: el.closest('.hero') ? 'top top' : 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });

    q('[data-rise]').forEach((el: HTMLElement) => {
      const words = el.querySelectorAll('.w');
      gsap.from(words.length ? words : el, { opacity: 0, y: 26, duration: 0.8, ease: 'power3.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });

    // Letter: rises onto the desk, then reads itself line by line
    const words = q('.letter-paper .w') as HTMLElement[];
    const tops = [...new Set(words.map((w) => Math.round(w.getBoundingClientRect().top)))];
    gsap.timeline({ scrollTrigger: { trigger: '.letter', start: 'top 78%', once: true } })
      .from('.letter', { y: 130, rotation: 5, opacity: 0, duration: 1.2, ease: 'power3.out' })
      .from('.letter-paper > img', { opacity: 0, duration: 0.6 }, 0.6)
      .from(words, { opacity: 0, y: 12, duration: 0.6, ease: 'power2.out', delay: 0, stagger: (_i: number, el: Element) => tops.indexOf(Math.round(el.getBoundingClientRect().top)) * 0.2 }, 0.75);

    // Pathways: each world assembles around its poster
    q('.path').forEach((el: HTMLElement) => {
      const p = gsap.utils.selector(el);
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', once: true }, defaults: { ease: 'power3.out' } })
        .from(p('.path-text > *'), { opacity: 0, y: 30, duration: 0.8, stagger: 0.1 }, 0)
        .from(p('.path-env > *:not(.env-back)'), { opacity: 0, duration: 0.9, stagger: 0.12 }, 0.2)
        .from(p('.path-frame'), { opacity: 0, y: 60, rotationX: -14, transformPerspective: 900, transformOrigin: '50% 100%', duration: 1.1 }, 0.35);
      if (el.querySelector('[data-graph]')) {
        tl.from(p('.bar'), { scaleY: 0, transformOrigin: '50% 100%', duration: 1, stagger: 0.1 }, 0.2)
          .fromTo(p('.trend'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0.6)
          .from(p('.trend-dot'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5 }, 1.9);
      }
      const book = el.querySelector<HTMLElement>('[data-turn]');
      if (book) {
        const s = { f: 0 };
        gsap.to(s, { f: 19, duration: 1.7, ease: 'power1.inOut', repeat: -1, repeatDelay: 2.4, onUpdate: () => frame(book, Math.round(s.f), 5, 4), scrollTrigger: { trigger: book, toggleActions: 'play pause resume pause' } });
      }
    });

    // Transport: headline first, then the bus drives in
    const bus = root.querySelector<HTMLElement>('[data-bus]');
    const land = root.querySelector<HTMLElement>('.valley-land');
    const road = root.querySelector<HTMLElement>('.road');
    if (bus && land && road) {
      const wheels = q('.wheel');
      const s = { t: -0.35 };
      const place = () => {
        const W = land.clientWidth, H = road.clientHeight, w = bus.offsetWidth;
        const c = s.t, k = Math.min(1, Math.max(0, c));
        const slope = ((96 * k - 48) / 100) * H / W;
        gsap.set(bus, { x: c * W - w / 2, y: (roadY(k) / 100) * H + H * 0.13, rotation: (Math.atan(slope) * 180) / Math.PI });
        gsap.set(wheels, { rotation: ((c * W) / (w * 0.054)) * (180 / Math.PI) });
      };
      place();
      const n = root.querySelector<HTMLElement>('[data-count]');
      const count = { v: 0 };
      if (n) n.textContent = '0';
      // The headline shows as soon as it enters the screen, so a quick scroll never misses it
      gsap.timeline({ scrollTrigger: { trigger: '.valley-title', start: 'top 98%', once: true } })
        .from(q('.valley-title .v-line, .valley-title b, .valley-head > p'), { opacity: 0, y: 18, duration: 0.45, stagger: 0.05, ease: 'power3.out' }, 0)
        .to(count, { v: 18, duration: 0.9, ease: 'power2.out', onUpdate: () => { if (n) n.textContent = String(Math.round(count.v)); } }, 0);
      gsap.to(s, { t: 0.5, duration: 2.8, ease: 'power2.out', onUpdate: place, scrollTrigger: { trigger: '.valley', start: 'top 60%', once: true } });
      const onResize = () => place();
      window.addEventListener('resize', onResize);
      q('[data-hill]').forEach((h: HTMLElement) => {
        const d = Number(h.dataset.hill);
        gsap.fromTo(h, { y: d > 5 ? 30 : (4 - d) * 16 }, { y: d > 5 ? -40 : (4 - d) * -10, ease: 'none', scrollTrigger: { trigger: '.valley', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      });
      ScrollTrigger.addEventListener('refresh', place);
    }
    gsap.from(q('[data-stop]'), { opacity: 0, y: -26, duration: 0.7, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: '.stop-list', start: 'top 82%', once: true } });

    // Calendar: 27, 28, 29, 30 fold away to reveal 31
    const flips = (q('.cal-flip') as HTMLElement[]).reverse();
    gsap.timeline({ scrollTrigger: { trigger: '.cal', start: 'top 68%', once: true } })
      .fromTo(flips, { visibility: 'visible', rotationX: 0 }, { rotationX: 178, duration: 0.85, ease: 'power2.in', stagger: 0.42 }, 0.4)
      .set(flips, { visibility: 'hidden' })
      .from('.cal-page:not(.cal-flip) span', { opacity: 0, y: 12, duration: 0.6 }, '-=0.3');

    // Map: routes draw towards Rathnapura, then the pin lands
    gsap.timeline({ scrollTrigger: { trigger: '.map', start: 'top 72%', once: true } })
      .from(q('.town'), { opacity: 0, duration: 0.5, stagger: 0.1 })
      .fromTo(q('.map-routes path'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.1, ease: 'power2.inOut' }, 0.3)
      .from(q('.map-pin img'), { y: -70, opacity: 0, duration: 0.8, ease: 'power3.in' }, 1.1)
      .from(q('.map-pin i, .map-here'), { opacity: 0, duration: 0.5 }, 1.9);

    // Closing: the book opens as it is reached and light comes up from the pages
    const book = root.querySelector<HTMLElement>('[data-openbook]');
    if (book) {
      const s = { f: 0 };
      frame(book, 0, 5, 4);
      gsap.timeline({ scrollTrigger: { trigger: book, start: 'top 88%', end: 'top 42%', scrub: 0.5 } })
        .to(s, { f: 19, ease: 'none', duration: 1, onUpdate: () => frame(book, Math.round(s.f), 5, 4) }, 0)
        .fromTo('[data-beam]', { opacity: 0, scaleY: 0.3 }, { opacity: 1, scaleY: 1, transformOrigin: '50% 100%', ease: 'power1.in', duration: 0.8 }, 0.25)
        .from('.c-cap', { opacity: 0, y: 90, duration: 0.6 }, 0.45);
    }
  }, root);

  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener('load', onLoad);

  return {
    playHero: () => hero?.play(),
    destroy: () => {
      window.removeEventListener('load', onLoad);
      live.disconnect();
      near.disconnect();
      mm.revert();
    },
  };
}
