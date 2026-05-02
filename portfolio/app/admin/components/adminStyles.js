export const adminPanel =
  "relative overflow-hidden rounded-md border border-white/[0.10] bg-white/[0.035] shadow-[0_24px_80px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.055)] backdrop-blur-xl before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:content-['']";

export const adminPanelHeader =
  'border-b border-white/[0.075] bg-white/[0.025] px-3.5 py-3.5 sm:px-5 sm:py-4';

export const adminPanelFooter =
  'flex flex-wrap items-center justify-end gap-2 border-t border-white/[0.075] bg-black/25 px-3.5 py-3.5 sm:px-5';

export const adminRow =
  'grid gap-2.5 border-b border-white/[0.06] px-3.5 py-3.5 transition-colors duration-150 last:border-b-0 hover:bg-white/[0.018] focus-within:bg-white/[0.026] sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-3 sm:px-5 sm:py-4 lg:grid-cols-[172px_minmax(0,1fr)]';

export const adminLabel =
  'text-[13px] font-bold leading-6 text-neutral-100 sm:text-sm sm:leading-9';

export const adminHint =
  'mt-2 text-xs font-semibold leading-5 text-neutral-500 sm:text-sm sm:leading-6';

export const adminInput =
  'min-h-10 w-full rounded-md border border-white/[0.11] bg-black/35 px-3 py-2.5 text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] outline-none transition-colors duration-150 placeholder:text-neutral-600 hover:border-white/[0.18] hover:bg-black/45 focus:border-[#5164ff]/70 focus:bg-black/50 focus:ring-2 focus:ring-[#2F44CE]/20 sm:text-sm';

export const adminTextarea =
  `${adminInput} min-h-28 resize-y leading-6`;

export const adminCheckbox =
  'mt-1 size-4 rounded border-white/15 bg-black/40 accent-[#2F44CE]';

const buttonBase =
  'inline-flex min-h-10 items-center justify-center rounded-md px-3.5 py-2 text-sm font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F44CE]/25 disabled:cursor-not-allowed disabled:opacity-50';

const iconButtonBase =
  'inline-flex size-9 shrink-0 items-center justify-center rounded-md text-sm font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F44CE]/25 disabled:cursor-not-allowed disabled:opacity-50';

export const adminButton = {
  primary: `${buttonBase} border border-[#5164ff]/60 bg-[#2F44CE]/95 text-white shadow-[0_0_24px_rgba(47,68,206,0.22)] hover:bg-[#4055e6] active:bg-[#2639b9]`,
  secondary: `${buttonBase} border border-white/[0.10] bg-white/[0.045] text-neutral-200 hover:border-white/[0.20] hover:bg-white/[0.07] hover:text-white active:bg-white/[0.045]`,
  danger: `${buttonBase} border border-red-500/30 bg-red-500/[0.08] text-red-100 hover:border-red-400/45 hover:bg-red-500/[0.13] active:bg-red-500/[0.09]`,
  ghost: `${buttonBase} border border-transparent text-neutral-400 hover:bg-white/[0.05] hover:text-white active:bg-white/[0.03]`,
};

export const adminIconButton = {
  secondary: `${iconButtonBase} border border-white/[0.10] bg-white/[0.045] text-neutral-200 hover:border-white/[0.20] hover:bg-white/[0.07] hover:text-white active:bg-white/[0.045]`,
  danger: `${iconButtonBase} border border-red-500/30 bg-red-500/[0.08] text-red-100 hover:border-red-400/45 hover:bg-red-500/[0.13] active:bg-red-500/[0.09]`,
};

export const adminAlert = {
  error:
    'rounded-md border border-red-500/25 bg-red-500/[0.08] px-3 py-2 text-sm font-semibold text-red-100',
  success:
    'rounded-md border border-[#5164ff]/30 bg-[#2F44CE]/10 px-3 py-2 text-sm font-semibold text-blue-100',
};

export const adminDivider =
  'h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent';

export const adminBadge =
  "inline-flex items-center gap-2 rounded-full border border-white/[0.10] bg-white/[0.035] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] before:block before:size-1.5 before:rounded-full before:bg-[#2F44CE] before:content-['']";
