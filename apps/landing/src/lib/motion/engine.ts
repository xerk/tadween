import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* The landing motion engine: GSAP word reveals in the hero, scroll reveals and staggers,
   a gentle parallax on product screenshots, the live mocks and agent chats that play once
   they're on screen (.is-in), and the CTA band growing out of the page.
   prefers-reduced-motion gets the finished states with no scroll effects. Only transform,
   opacity and clip-path animate. Under the home intro it waits for the intro's cue.
   Returns a cleanup function. */
export function initLanding(root: HTMLElement): () => void {
  const html = document.documentElement;
  const mm = gsap.matchMedia(root);

  // While the home intro (lib/motion/intro.ts) covers the page, everything waits for its cue:
  // GSAP's clock is paused (tweens still set their start values, so nothing flashes) and the
  // mocks hold their sequence. Whatever happens to the intro, the wait ends when landing.css
  // lifts it by itself, at 6s.
  let held = html.classList.contains('intro-on') && !html.classList.contains('intro-cued');
  let lapse: number | undefined;
  const waiting: (() => void)[] = [];
  const whenCued = (fn: () => void) => (held ? waiting.push(fn) : fn());
  const cue = () => {
    if (!held) return;
    held = false;
    window.clearTimeout(lapse);
    gsap.globalTimeline.resume();
    waiting.splice(0).forEach((fn) => fn());
  };
  if (held) {
    gsap.globalTimeline.pause();
    window.addEventListener('pz:intro-cue', cue, { once: true });
    lapse = window.setTimeout(cue, Math.max(0, 6000 - performance.now()));
  }

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      reduce: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 961px)',
    },
    (ctx) => {
      const { reduce, desktop } = ctx.conditions as Record<string, boolean>;

      // Hero copy: English words rise out of a mask; Arabic lines fade up whole.
      // `motion-ready` lifts the pre-paint hiding in landing.css before the tweens read
      // their end values.
      html.classList.add('motion-ready');
      if (!reduce) {
        root.querySelectorAll<HTMLElement>('[data-split]').forEach((el, i) => {
          gsap.from(el.querySelectorAll('.lw-i'), { yPercent: 115, opacity: 0, duration: 1.05, ease: 'expo.out', stagger: 0.05, delay: 0.1 + i * 0.15 });
        });
        // `data-hero-in="rise"` was painted before the engine started (for Largest Contentful
        // Paint), so it only rises; the rest fade up too.
        gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-hero-in]')).forEach((el, i) => {
          const painted = el.dataset.heroIn === 'rise';
          gsap.from(el, { y: 20, ...(painted ? {} : { opacity: 0 }), duration: 0.9, ease: 'power3.out', delay: 0.35 + i * 0.07 });
        });
      }

      // Mocks and chats play their CSS sequence once on screen; with reduced motion they
      // are marked at once and show the finished state.
      root.querySelectorAll<HTMLElement>('[data-art]').forEach((el) => {
        if (reduce) {
          el.classList.add('is-in');
          return;
        }
        ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => whenCued(() => el.classList.add('is-in')) });
      });

      if (!reduce) {
        root.querySelectorAll('[data-reveal]').forEach((el) => {
          gsap.from(el, { y: 32, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });
        root.querySelectorAll('[data-stagger]').forEach((el) => {
          gsap.from(el.children, { y: 32, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
        });
        // Screenshots drift a little slower than the page on desktop.
        if (desktop) {
          root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
            gsap.fromTo(el, { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
          });
        }
        // The CTA band grows out of the page.
        root.querySelectorAll('[data-cta]').forEach((cta) => {
          gsap.fromTo(
            cta,
            { clipPath: 'inset(8% 6% 8% 6% round 40px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 32px)', ease: 'none', scrollTrigger: { trigger: cta, start: 'top 95%', end: 'top 55%', scrub: true } },
          );
        });
      }
    },
  );

  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh);

  return () => {
    window.removeEventListener('load', refresh);
    window.removeEventListener('pz:intro-cue', cue);
    window.clearTimeout(lapse);
    if (held) gsap.globalTimeline.resume();
    mm.revert();
    html.classList.remove('motion-ready');
  };
}
