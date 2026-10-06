'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLoader } from '@/app/context/LoaderContext';

const loadingSteps = [
  'Fetching portfolio',
  'Preparing layout',
  'Loading works',
  'Ready',
];

export default function TopLoader() {
  const { loading, loadingKey } = useLoader();
  const prefersReducedMotion = useReducedMotion();
  const startedAtRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  const progressLabel = Math.round(progress).toString().padStart(2, '0');
  const stepLabel = useMemo(() => {
    const index = Math.min(
      loadingSteps.length - 1,
      Math.floor((progress / 100) * loadingSteps.length)
    );

    return loadingSteps[index];
  }, [progress]);

  useEffect(() => {
    if (!loading || loadingKey === 0) return;

    startedAtRef.current = performance.now();
    setVisible(true);
    setProgress(4);

    const interval = setInterval(() => {
      setProgress((current) => {
        const easing = current < 60 ? 7 : current < 86 ? 3.2 : 0.9;
        return Math.min(current + Math.random() * easing, 94);
      });
    }, 150);

    return () => {
      clearInterval(interval);
    };
  }, [loading, loadingKey]);

  useEffect(() => {
    if (loading || !visible) return;

    const elapsed = performance.now() - startedAtRef.current;
    const finishDelay = Math.max(0, 620 - elapsed);
    const finishTimeout = setTimeout(() => {
      setProgress(100);
    }, finishDelay);
    const hideTimeout = setTimeout(() => {
      setVisible(false);
    }, finishDelay + 420);

    return () => {
      clearTimeout(finishTimeout);
      clearTimeout(hideTimeout);
    };
  }, [loading, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex min-h-dvh flex-col justify-between overflow-hidden bg-black px-5 py-5 text-white sm:min-h-screen sm:px-8 sm:py-7"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.36,
            ease: 'easeOut',
          }}
          aria-live="polite"
          aria-busy={loading}
        >
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'linear-gradient(rgba(255,255,255,0.014) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.014) 1px, transparent 1px)',
              backgroundSize: '76px 76px',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.035),transparent_28%,rgba(47,68,206,0.055))]"
            aria-hidden="true"
          />

          <header className="relative z-10 flex items-center justify-between text-[11px] font-bold uppercase text-neutral-500">
            <span>oaziz.cc</span>
            <span>portfolio</span>
          </header>

          <main className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.10] bg-white/[0.035] px-3 py-1 text-[11px] font-bold uppercase text-neutral-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: 'easeOut' }}
            >
              <span className="size-1.5 rounded-full bg-[#2F44CE]" />
              Loading portfolio
            </motion.div>

            <div className="mt-7 overflow-hidden sm:mt-8">
              <motion.p
                className="text-[clamp(4.5rem,19vw,12rem)] font-bold leading-[0.8] text-white"
                initial={prefersReducedMotion ? false : { y: '105%' }}
                animate={prefersReducedMotion ? {} : { y: 0 }}
                exit={prefersReducedMotion ? {} : { y: '-105%' }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              >
                {progressLabel}
              </motion.p>
            </div>

            <div className="mt-6 h-px w-full max-w-[620px] overflow-hidden bg-white/[0.13]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#2F44CE] via-white to-white"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.22,
                  ease: 'easeOut',
                }}
              />
            </div>

            <div className="mt-4 flex w-full max-w-[620px] items-center justify-between gap-4 text-[11px] font-bold uppercase text-neutral-500">
              <span>00</span>
              <span className="truncate text-neutral-400">{stepLabel}</span>
              <span>100</span>
            </div>
          </main>

          <footer className="relative z-10 flex items-end justify-between gap-4 text-[11px] font-bold uppercase text-neutral-500">
            <span>Full-stack</span>
            <span className="text-right">UI/UX designer</span>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
