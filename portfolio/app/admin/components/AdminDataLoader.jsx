'use client';

import { adminPanel } from './adminStyles';

export default function AdminDataLoader({ label }) {
  return (
    <section className={`${adminPanel} min-h-[220px]`} aria-busy="true" aria-live="polite">
      <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 px-5 py-10 text-center">
        <div
          className="size-8 rounded-full border-2 border-white/10 border-t-[#2F44CE] motion-safe:animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold text-neutral-300">{label}</p>
      </div>
    </section>
  );
}
