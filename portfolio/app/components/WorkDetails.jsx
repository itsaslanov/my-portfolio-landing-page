"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import {
  getWorkCategoryLabel,
  getWorkCategoryDotColor,
  normalizeWorkCategory,
} from "@/app/utils/workCategories";
import {
  getWorkStatusLabel,
  normalizeWorkStatus,
} from "@/app/utils/workDetailsFields";
import { PROJECT_QUERY_PARAM } from "@/app/utils/workSlug";

// Same open/close motion as before: backdrop fades, the panel springs up from
// a slightly smaller scale, then the content staggers in.
const panelTransition = {
  type: "spring",
  stiffness: 230,
  damping: 30,
  mass: 0.9,
};

const contentVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.14 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22, filter: "blur(7px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Display-name fixes for tags typed loosely in the admin.
const TECH_NAME_FIXES = {
  "next.js": "Next.js",
  nextjs: "Next.js",
  buymeacoffe: "Buy Me a Coffee",
  buymeacoffee: "Buy Me a Coffee",
  framermotion: "Framer Motion",
  tailwindcss: "Tailwind CSS",
  adobephotoshop: "Photoshop",
  css3: "CSS3",
  "es6+": "ES6+",
};

function fixTechName(name) {
  return TECH_NAME_FIXES[name.toLowerCase().replace(/\s+/g, "")] || name;
}

function cleanTechItems(items = []) {
  const seen = new Set();
  return items
    .map((item) => fixTechName(String(item).trim()))
    .filter((item) => {
      const key = item.toLowerCase();
      if (!item || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

/**
 * Role, year, status, sections, stack and GitHub URL are optional: each is
 * hidden when a project doesn't have it. Without `stack`, the flat tag list
 * is shown as one ungrouped row.
 */
function buildStackGroups(work, techList) {
  if (Array.isArray(work.stack) && work.stack.length > 0) {
    return work.stack
      .map((group) => ({
        group: group.group || "",
        items: cleanTechItems(group.items),
      }))
      .filter((group) => group.items.length > 0);
  }

  const items = cleanTechItems(techList);
  return items.length > 0 ? [{ group: "", items }] : [];
}

function TechTag({ children }) {
  return (
    <span className="rounded-md border border-white/[0.12] bg-white/[0.03] px-3 py-1 text-[13px] font-medium text-[#d4d4d8]">
      {children}
    </span>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

// Copies https://oaziz.cc/?project=<slug> and briefly shows "Copied".
function CopyLinkButton({ slug, isKo }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?${PROJECT_QUERY_PARAM}=${encodeURIComponent(slug)}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return; // Clipboard blocked (e.g. insecure context): do nothing.
    }
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 1600);
  };

  const copiedLabel = isKo ? "복사됨" : "Copied";

  return (
    <button
      type="button"
      onClick={copyLink}
      aria-label={isKo ? "프로젝트 링크 복사" : "Copy link to this project"}
      className="fixed right-16 top-4 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white/80 outline-none backdrop-blur-md transition-colors duration-150 hover:border-white/40 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 md:absolute md:right-[4.25rem] md:top-5"
    >
      {copied ? <CheckIcon /> : <LinkIcon />}
      <span
        aria-live="polite"
        className={`pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-md border border-white/[0.12] bg-black/70 px-2 py-1 text-xs font-medium text-white backdrop-blur-md transition-opacity duration-150 ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function WorkDetails({ work, techList = [], closeModal, returnFocusEl }) {
  const { locale } = useLanguage();
  const isKo = locale === "ko";
  const titleId = useId();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  const category = normalizeWorkCategory(work.workCategory);
  const isDesign = category === "design";
  const sections = Array.isArray(work.sections)
    ? work.sections.filter((section) => section?.title || section?.body)
    : [];
  const stackGroups = buildStackGroups(work, techList);

  const status = normalizeWorkStatus(work.status);
  const isLive = status === "live";
  const metaRows = [
    { label: isKo ? "역할" : "Role", value: work.role },
    { label: isKo ? "연도" : "Year", value: work.year },
    {
      label: isKo ? "상태" : "Status",
      value: status && (
        <span
          className={`inline-flex items-center gap-2 ${isLive ? "text-[#4ade80]" : ""}`}
        >
          {isLive && (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4ade80]" />
          )}
          {getWorkStatusLabel(status, locale)}
        </span>
      ),
    },
    {
      label: isKo ? "코드" : "Code",
      value: work.repoPrivate && (
        <span className="inline-flex items-center gap-1.5 text-[13px] text-[#a1a1aa]">
          <LockIcon />
          {isKo ? "비공개 저장소" : "Private repo"}
        </span>
      ),
    },
  ].filter((row) => row.value);

  // Design projects link to Behance; others to the live site. Both use the
  // project's preview URL.
  const primaryHref = work.projectPreview;
  const primaryLabel = isDesign
    ? isKo ? "Behance에서 보기" : "View on Behance"
    : isKo ? "사이트 방문" : "Visit live site";
  // A private repo hides the GitHub button even if a URL is saved.
  const githubHref = work.repoPrivate ? "" : work.githubUrl;

  // Scroll lock, Escape to close, initial focus, and focus return on close.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKey = (event) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
      returnFocusEl?.focus({ preventScroll: true });
    };
  }, [closeModal, returnFocusEl]);

  // Keep Tab / Shift+Tab inside the dialog.
  const handleTrapKeyDown = (event) => {
    if (event.key !== "Tab") return;

    const focusable = Array.from(
      dialogRef.current?.querySelectorAll(FOCUSABLE) || []
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) closeModal();
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/70 backdrop-blur-[8px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <div
        className="flex min-h-full items-start justify-center md:px-6 md:py-12"
        onClick={closeOnBackdrop}
      >
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onKeyDown={handleTrapKeyDown}
          // overflow-clip (not hidden) rounds the hero without breaking the
          // sticky meta panel.
          className="relative min-h-dvh w-full overflow-clip bg-[#151515] md:min-h-0 md:max-w-[1024px] md:rounded-2xl md:border md:border-white/[0.1]"
          style={{ transformOrigin: "center top" }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.965 }}
          transition={panelTransition}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeModal}
            aria-label={isKo ? "프로젝트 상세 닫기" : "Close project details"}
            className="fixed right-4 top-4 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white/80 outline-none backdrop-blur-md transition-colors duration-150 hover:border-white/40 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 md:absolute md:right-5 md:top-5"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          {work.slug && <CopyLinkButton slug={work.slug} isKo={isKo} />}

          <motion.div variants={contentVariants} initial="hidden" animate="show">
            {work.projectImage && (
              <motion.div
                variants={itemVariants}
                className="aspect-video max-h-[420px] w-full overflow-hidden border-b border-white/[0.08] bg-white/[0.02]"
              >
                <motion.img
                  src={work.projectImage}
                  alt={work.projectName}
                  className="h-full w-full object-cover"
                  initial={{ scale: 1.04 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </motion.div>
            )}

            <div
              // Right column: 40% on tablets, then a fixed 380px on desktop so a
              // 4-tag group like "Node.js, Express, Socket.IO, Supabase" fits on
              // one line.
              className={`grid gap-10 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-8 md:grid-cols-[3fr_2fr] md:pb-8 lg:grid-cols-[minmax(0,1fr)_380px] ${
                work.projectImage ? "pt-8" : "pt-20"
              }`}
            >
              {/* Left: story */}
              <div className="min-w-0">
                {/* Same eyebrow as the project list rows. */}
                <motion.p
                  variants={itemVariants}
                  className="type-eyebrow flex items-center gap-2 text-[12px] tracking-[0.12em]"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: getWorkCategoryDotColor(category) }}
                  />
                  {getWorkCategoryLabel(category, locale)}
                </motion.p>

                <motion.h2
                  id={titleId}
                  variants={itemVariants}
                  className="mt-3 text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[32px]"
                >
                  {work.projectName}
                </motion.h2>

                {work.description && (
                  <motion.p
                    variants={itemVariants}
                    className="mt-3 max-w-[62ch] text-base leading-[1.85] text-[#b4b4bb]"
                  >
                    {work.description}
                  </motion.p>
                )}

                {sections.length > 0 && (
                  <motion.div variants={itemVariants} className="mt-8 space-y-9">
                    {sections.map((section, index) => (
                      <section key={`${section.title}-${index}`}>
                        {section.title && (
                          <h3 className="text-[15px] font-semibold text-white">
                            {section.title}
                          </h3>
                        )}
                        {section.body && (
                          <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.7] text-[#b4b4bb]">
                            {section.body}
                          </p>
                        )}
                      </section>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Right: meta panel */}
              <motion.aside
                variants={itemVariants}
                className="border-t border-white/[0.1] pt-8 md:sticky md:top-6 md:self-start md:border-l md:border-t-0 md:pl-8 md:pt-0"
              >
                {metaRows.length > 0 && (
                  <dl className="grid grid-cols-[88px_1fr] gap-x-4 gap-y-3 text-[15px]">
                    {metaRows.map((row) => (
                      <div key={row.label} className="contents">
                        <dt className="text-[#8a8a8a]">{row.label}</dt>
                        <dd className="font-normal text-white">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {stackGroups.length > 0 && (
                  <div className={`space-y-4 ${metaRows.length > 0 ? "mt-7" : ""}`}>
                    {stackGroups.map((group, index) => (
                      <div key={group.group || index}>
                        <p className="mb-2 text-sm text-[#8a8a8a]">
                          {group.group || (isKo ? "기술 스택" : "Tech stack")}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <TechTag key={item}>{item}</TechTag>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {(primaryHref || githubHref) && (
                  <div className="mt-8 flex gap-2">
                    {primaryHref && (
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#f0efea] px-4 text-[15px] font-medium text-[#0b0b0b] outline-none transition-colors duration-150 hover:bg-[#e4e4e7] focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515]"
                      >
                        {primaryLabel}
                        <ArrowUpRightIcon />
                      </a>
                    )}
                    {githubHref && (
                      <a
                        href={githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={isKo ? "GitHub에서 소스 보기" : "View source on GitHub"}
                        className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-white/20 text-[#d4d4d8] outline-none transition-colors duration-150 hover:border-white/[0.24] hover:text-white focus-visible:ring-2 focus-visible:ring-white/40"
                      >
                        <GitHubIcon />
                      </a>
                    )}
                  </div>
                )}
              </motion.aside>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
