'use client';

import { useEffect, useRef } from 'react';
import { useLoader } from '@/app/context/LoaderContext';

// Times are measured from the start of the page load (performance.now()).
const MIN_VISIBLE_MS = 900;
const MAX_VISIBLE_MS = 4000;
const HOLD_AT_100_MS = 200;
const EXIT_MS = 500; // page fade/slide (overlay fade is 400ms, CSS)
const REDUCED_EXIT_MS = 150;
const TWEEN_MS = 450; // counter catch-up per progress step

// Real progress: each finished step moves the counter forward.
// "data" + "images": the hero images only exist once the portfolio data
// has loaded, so both are tracked.
const STEPS = ['fonts', 'load', 'data', 'images'];

// cubic-bezier(.65, 0, .35, 1) is the standard ease-in-out-cubic curve.
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function waitForAboveFoldImages() {
  const pending = Array.from(document.images).filter(
    (img) => !img.complete && img.getBoundingClientRect().top < window.innerHeight
  );
  return Promise.all(
    pending.map(
      (img) =>
        new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        })
    )
  );
}

/**
 * Drives the loading screen rendered by IntroLoader.jsx: counts 00 -> 100 as
 * real loading steps finish, then fades the overlay out and the page in.
 * <html data-intro>: active -> leaving -> done ("skip" = not shown).
 */
function startLoader(root) {
  const counter = document.querySelector('.intro-count');
  const fill = document.querySelector('.intro-fill');
  const year = document.querySelector('.intro-year');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (year) year.textContent = String(new Date().getFullYear());

  const done = new Set();
  const timers = [];
  let raf = 0;
  let stopped = false;
  let exiting = false;
  let shown = 0; // displayed progress, 0..1
  let tween = { from: 0, to: 0, start: 0 };

  const render = (value) => {
    if (counter) counter.textContent = String(Math.round(value * 100)).padStart(2, '0');
    if (fill) fill.style.transform = `scaleX(${value})`;
  };

  const finishPage = () => {
    root.dataset.intro = 'done';
    document.body.removeAttribute('aria-busy');
  };

  const exit = () => {
    if (exiting || stopped) return;
    exiting = true;
    root.dataset.intro = 'leaving';
    timers.push(setTimeout(finishPage, reduceMotion ? REDUCED_EXIT_MS : EXIT_MS));
  };

  // Once at 100: hold briefly, but never leave before the minimum time.
  const scheduleExit = () => {
    const wait = Math.max(HOLD_AT_100_MS, MIN_VISIBLE_MS - performance.now());
    timers.push(setTimeout(exit, wait));
  };

  const tick = (now) => {
    if (stopped) return;
    const t = Math.min(1, (now - tween.start) / TWEEN_MS);
    shown = tween.from + (tween.to - tween.from) * easeInOutCubic(t);
    render(shown);

    if (shown >= 1) {
      scheduleExit();
      return;
    }
    raf = requestAnimationFrame(tick);
  };

  const setTarget = (target) => {
    if (target <= tween.to) return; // never backwards
    if (reduceMotion) {
      if (target >= 1) scheduleExit();
      return;
    }
    tween = { from: shown, to: target, start: performance.now() };
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };

  const markDone = (step) => {
    if (stopped || done.has(step)) return;
    done.add(step);
    setTarget(done.size / STEPS.length);
  };

  document.body.setAttribute('aria-busy', 'true');
  if (reduceMotion) render(1); // static: line filled, no counting

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() =>
    markDone('fonts')
  );

  const onLoad = () => markDone('load');
  if (document.readyState === 'complete') onLoad();
  else window.addEventListener('load', onLoad, { once: true });

  // Fallback: finish anyway after the maximum time.
  timers.push(
    setTimeout(
      () => STEPS.forEach(markDone),
      Math.max(0, MAX_VISIBLE_MS - performance.now())
    )
  );

  return {
    dataReady() {
      markDone('data');
      requestAnimationFrame(() => {
        waitForAboveFoldImages().then(() => markDone('images'));
      });
    },
    destroy() {
      stopped = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener('load', onLoad);
    },
  };
}

export default function TopLoader() {
  const { loading, loadingKey } = useLoader();
  const loaderRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== 'active') return undefined;

    const loader = startLoader(root);
    loaderRef.current = loader;

    return () => {
      loader.destroy();
      loaderRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (loadingKey > 0 && !loading) loaderRef.current?.dataReady();
  }, [loading, loadingKey]);

  return null;
}
