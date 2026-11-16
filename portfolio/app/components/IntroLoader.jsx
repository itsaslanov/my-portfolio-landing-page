// Loading screen markup. A server component on purpose: it is part of the
// initial HTML, so it shows from the very first paint, before any JavaScript
// has downloaded. TopLoader.jsx drives the counter and the exit.
// Styles: globals.css, "Loading screen".

const SEEN_KEY = 'intro-seen';

// Runs inline in <head> before first paint. Home page + first visit this
// session (or "?intro" in the URL) -> "active"; otherwise "skip".
export const INTRO_SCRIPT = `(function(){var d=document.documentElement,s='skip';try{var force=new URLSearchParams(location.search).has('intro');if(location.pathname==='/'&&(force||sessionStorage.getItem('${SEEN_KEY}')!=='1')){s='active';sessionStorage.setItem('${SEEN_KEY}','1');}}catch(e){}d.setAttribute('data-intro',s);})();`;

export default function IntroLoader() {
  return (
    <div className="intro-loader" role="status" aria-label="Loading">
      <div className="flex items-start justify-between gap-4" aria-hidden="true">
        <p className="type-eyebrow flex items-center gap-2">
          <span className="intro-dot" />
          Aziz
        </p>
        <p className="type-eyebrow text-[#71717a]">
          Portfolio · <span className="intro-year">{new Date().getFullYear()}</span>
        </p>
      </div>

      <div aria-hidden="true">
        <div className="flex items-end justify-between gap-4">
          <p className="type-eyebrow">Loading</p>
          <p className="flex items-start">
            <span className="intro-count">00</span>
            <span className="intro-percent">%</span>
          </p>
        </div>
        <div className="intro-track">
          <div className="intro-fill" />
        </div>
      </div>
    </div>
  );
}
