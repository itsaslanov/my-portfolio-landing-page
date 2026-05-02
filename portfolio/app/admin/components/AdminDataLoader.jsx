'use client';

import { adminPanel } from './adminStyles';

export default function AdminDataLoader({ label }) {
  return (
    <section className={`${adminPanel} min-h-[220px]`} aria-busy="true" aria-live="polite">
      <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 px-4 py-10 text-center sm:px-5">
        <div
          className="size-8 rounded-full border-2 border-white/10 border-t-[#5164ff] motion-safe:animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold text-neutral-400">{label}</p>
      </div>
    </section>
  );
}
