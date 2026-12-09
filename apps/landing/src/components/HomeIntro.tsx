import { IntroController } from './IntroController';
import { Logo } from './Logo';

/* Runs before the intro paints. It plays on the first home page of a visit and on every reload,
   and never under reduced motion (the theme script sets `motion-ok` only when motion is allowed).
   Without JavaScript nothing sets `intro-on`, so the veil never shows. */
const introScript = `(function(){var d=document.documentElement;if(!d.classList.contains('motion-ok'))return;
try{var k='tadween-intro',n=performance.getEntriesByType('navigation')[0];
if(sessionStorage.getItem(k)&&!(n&&n.type==='reload'))return;sessionStorage.setItem(k,'1')}catch(e){}
d.classList.add('intro-on')})();`;

/** The home page's loading intro: on a veil over the page, the logo writes itself, the word
    comes in and a glow blooms behind them, all in CSS so it starts on first paint
    (landing.css, "Home intro"). Its handoff (lib/motion/intro.ts, started by IntroController)
    then fades the veil, glides the logo onto the bar's and cues the hero. The lockup is the
    bar's own logo, scaled up, so it lands on it exactly. Decorative: the page under it is
    already there for readers and crawlers. */
export function HomeIntro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <div className="pz-intro" aria-hidden="true" data-intro>
        <div className="pz-intro-veil">
          <span className="pz-intro-glow" />
        </div>
        <div className="pz-intro-stage">
          <Logo className="pz-intro-logo" />
        </div>
        <IntroController />
      </div>
    </>
  );
}
