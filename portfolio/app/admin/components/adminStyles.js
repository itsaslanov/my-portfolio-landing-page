export const adminPanel =
  "relative overflow-hidden rounded-sm border border-white/[0.08] bg-black/20 backdrop-blur-sm shadow-[0_20px_70px_rgba(0,0,0,0.28)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-neutral-700 before:to-transparent before:content-['']";

export const adminPanelHeader =
  'border-b border-white/[0.07] bg-white/[0.015] px-4 py-4 sm:px-5';

export const adminPanelFooter =
  'flex flex-wrap items-center justify-end gap-2 border-t border-white/[0.07] bg-black/20 px-4 py-3 sm:px-5';

export const adminRow =
  'grid gap-3 border-b border-white/[0.055] px-4 py-4 transition-colors last:border-b-0 hover:bg-white/[0.015] focus-within:bg-white/[0.025] sm:grid-cols-[170px_minmax(0,1fr)] sm:px-5';

export const adminLabel =
  'text-sm font-bold leading-9 text-white';

export const adminHint =
  'mt-2 text-sm leading-6 text-neutral-500';

export const adminInput =
  'w-full rounded-sm border border-white/[0.09] bg-black/35 px-3 py-2 text-sm font-semibold text-white shadow-inner shadow-black/15 outline-none transition placeholder:text-neutral-600 hover:border-white/20 hover:bg-black/45 focus:border-[#2F44CE]/80 focus:bg-black/50 focus:ring-2 focus:ring-[#2F44CE]/15';

export const adminTextarea =
  `${adminInput} min-h-28 resize-y leading-6`;

export const adminCheckbox =
  'mt-1 size-4 rounded border-white/15 bg-black/40 accent-[#2F44CE]';

const buttonBase =
  'inline-flex min-h-9 items-center justify-center rounded-sm px-3 py-2 text-sm font-bold transition-opacity duration-100 hover:opacity-60 active:opacity-40 disabled:cursor-not-allowed disabled:opacity-50';

export const adminButton = {
  primary: `${buttonBase} border border-[#2F44CE]/70 bg-[#2F44CE] text-white`,
  secondary: `${buttonBase} border border-white/[0.09] bg-black/30 text-neutral-200`,
  danger: `${buttonBase} border border-red-500/25 bg-red-500/[0.08] text-red-100`,
  ghost: `${buttonBase} border border-transparent text-neutral-400`,
};

export const adminAlert = {
  error:
    'rounded-sm border border-red-500/25 bg-red-500/[0.08] px-3 py-2 text-sm text-red-100',
  success:
    'rounded-sm border border-[#2F44CE]/30 bg-[#2F44CE]/10 px-3 py-2 text-sm text-blue-100',
};

export const adminDivider =
  'h-px w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent';

export const adminBadge =
  'inline-flex items-center rounded-sm border border-white/[0.08] bg-black/30 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500';
