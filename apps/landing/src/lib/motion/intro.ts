import { animate, type AnimationPlaybackControlsWithThen } from 'motion/react';
import { ease } from '@animate-ui/react/utils/motion';

/* animate-ui.com's intro hands its logo to the header on this spring (taken as it is, not a
   token): calm, no overshoot, a touch lighter than spring.dialog. */
const LOGO_GLIDE = { type: 'spring', stiffness: 150, damping: 24, mass: 0.9 } as const;
/* The hero is cued with the bar's items, which come in after 0.25s (landing.css). */
const CUE_MS = 250;
/* landing.css lifts the intro by itself at 6s. A handoff starting later than this would still
   be running then, so the page is shown at once instead. */
const LATE_MS = 4500;

/* The home intro's handoff (components/HomeIntro.tsx). Once the write-on has played (the glow's
   CSS animation is the longest), the veil fades on ease.out, the lockup glides onto the bar's
   logo, the bar's other items come in (`intro-bar`, a CSS transition in landing.css) and the
   hero's entrance is cued: the engine waits for `pz:intro-cue` while <html> has `intro-on` and
   not `intro-cued`. Until then the page under the veil is inert, so focus can't go where nobody
   sees it. The lockup is the bar's logo scaled up from its centre, so the glide is a move to
   that logo's centre and a scale down to its size. Like the engine, it loads as a separate chunk,
   and only when the intro plays; the site has no AnimateUIProvider, so Animate UI's tokens are
   used at tempo 1. Returns a cleanup function. */
export function runIntro(intro: HTMLElement): () => void {
  const html = document.documentElement;
  const veil = intro.querySelector<HTMLElement>('.pz-intro-veil');
  const logo = intro.querySelector<HTMLElement>('.pz-intro-logo');
  const glow = intro.querySelector<HTMLElement>('.pz-intro-glow');
  const target = document.querySelector<HTMLElement>('[data-nav] .pz-logo');
  const bar = target?.parentElement;
  const page = Array.from(intro.parentElement?.children ?? []).filter((el) => el !== intro);

  let done = false;
  let cueTimer: number | undefined;
  const running: AnimationPlaybackControlsWithThen[] = [];

  const setInert = (on: boolean) => page.forEach((el) => el.toggleAttribute('inert', on));
  const cue = () => {
    html.classList.add('intro-cued');
    window.dispatchEvent(new Event('pz:intro-cue'));
  };
  // The bar's logo shows and the intro goes in the same frame, so the handoff can't be seen.
  const finish = () => {
    done = true;
    setInert(false);
    html.classList.remove('intro-on', 'intro-cued', 'intro-bar');
  };

  const release = () => {
    if (done) return;
    if (!veil || !logo || !target || !bar || performance.now() > LATE_MS) {
      cue();
      return finish();
    }
    setInert(false);
    intro.style.pointerEvents = 'none';
    const from = logo.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const start = from.width / logo.offsetWidth;
    const end = to.width / logo.offsetWidth;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    running.push(
      animate(veil, { opacity: 0 }, { duration: 0.6, ease: ease.out }),
      animate(logo, { transform: [`translate(0px, 0px) scale(${start})`, `translate(${dx}px, ${dy}px) scale(${end})`] }, LOGO_GLIDE)
    );
    html.classList.add('intro-bar');
    // Only the entrance's transitions: the items also hold the CSS fallback, which waits 6s.
    const barIn = Array.from(bar.children).flatMap((el) => el.getAnimations().filter((a) => a instanceof CSSTransition));
    cueTimer = window.setTimeout(cue, CUE_MS);
    Promise.all([...running, ...barIn].map((a) => a.finished))
      .catch(() => undefined)
      .then(() => !done && finish());
  };

  setInert(true);
  Promise.all((glow?.getAnimations() ?? []).map((a) => a.finished))
    .catch(() => undefined)
    .then(release);

  // Leaving before the handoff is over shows the page and lets the engine go on.
  return () => {
    window.clearTimeout(cueTimer);
    running.forEach((a) => a.stop());
    if (done) return;
    cue();
    finish();
  };
}
