import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import { Celebration } from "@/components/celebration";
import { cn } from "@/lib/utils";

export type PagePath =
  | "/"
  | "/surprise"
  | "/passcode"
  | "/letter"
  | "/memories"
  | "/resolutions"
  | "/forever";

export function Heart({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...(style ? { style } : {})}
    >
      <path d="M12 21s-7.5-4.6-9.8-9.3C.6 8.3 2.3 4.5 6 4.5c2.1 0 3.5 1.1 4.3 2.3.3.5 1.1.5 1.4 0 .8-1.2 2.2-2.3 4.3-2.3 3.700 0 5.400 3.800 3.800 7.200C19.500 16.400 12 21 12 21z" />
    </svg>
  );
}

export function PaperClip({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 16v30a6 6 0 0 0 12 0V12a9 9 0 0 0-18 0" transform="translate(3 2)" />
      <path d="M9 18v24a3 3 0 0 0 6 0V16" transform="translate(0 2)" />
    </svg>
  );
}

export function WashiTape({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("washi absolute h-7 w-24", className)} />;
}

/** Line-art film camera illustration. */
export function FilmCamera({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="8" y="24" width="104" height="58" rx="6" />
      <path d="M36 24l5-12h26l5 12" />
      <rect x="84" y="14" width="18" height="10" rx="2" />
      <circle cx="60" cy="53" r="20" />
      <circle cx="60" cy="53" r="12" />
      <path d="M52 49a9 9 0 0 1 6-5" />
      <rect x="16" y="32" width="14" height="8" rx="2" />
      <circle cx="98" cy="38" r="3" />
      <path d="M8 46h30M82 46h30" />
    </svg>
  );
}

export function WaxSeal({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("wax-seal inline-flex h-16 w-16 items-center justify-center", className)}
    >
      <Heart className="h-6 w-6" />
    </span>
  );
}

type PolaroidProps = {
  src: string;
  alt: string;
  caption?: string;
  rotate?: number;
  decoration?: "tape" | "clip" | "none";
  priority?: boolean;
  size?: "md" | "sm";
  className?: string;
  style?: CSSProperties;
};

export function Polaroid({
  src,
  alt,
  caption,
  rotate = -3,
  decoration = "tape",
  priority = false,
  size = "md",
  className,
  style,
}: PolaroidProps) {
  const small = size === "sm";
  return (
    <figure
      className={cn(
        "relative rotate-(--tilt) bg-paper shadow-polaroid transition-[rotate,scale] duration-500 ease-out hover:scale-[1.04] hover:rotate-0",
        small ? "w-24 p-1.5 pb-1.5 sm:w-36 sm:p-2 md:w-40" : "w-56 p-3 pb-4",
        className,
      )}
      style={{ "--tilt": `${rotate}deg`, ...style } as CSSProperties}
    >
      {decoration === "tape" && (
        <WashiTape
          className={cn(
            "left-1/2 -translate-x-1/2 -rotate-3",
            small ? "-top-2.5 h-5 w-14 sm:w-16" : "-top-3.5",
          )}
        />
      )}
      {decoration === "clip" && (
        <PaperClip
          className={cn(
            "absolute z-10 rotate-12 text-coffee/70",
            small ? "-top-4 right-2 h-9 w-4 sm:right-3" : "-top-6 right-5 h-14 w-6",
          )}
        />
      )}
      <div className="relative aspect-square overflow-hidden bg-beige">
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="h-full w-full object-cover sepia-[0.25] saturate-[0.9]"
        />
        <span className="pointer-events-none absolute inset-0 shadow-[inset_0_0_30px_color-mix(in_oklab,var(--coffee)_35%,transparent)]" />
      </div>
      <figcaption
        className={cn(
          "flex items-center justify-center text-center font-hand leading-tight text-coffee",
          small ? "min-h-6 pt-1 text-base sm:min-h-8 sm:text-xl" : "min-h-10 pt-2 text-2xl",
        )}
      >
        {caption}
      </figcaption>
    </figure>
  );
}

const HEARTS = [
  { left: "6%", size: 14, delay: 0, duration: 15 },
  { left: "18%", size: 22, delay: 4, duration: 18 },
  { left: "31%", size: 12, delay: 9, duration: 14 },
  { left: "44%", size: 18, delay: 2, duration: 20 },
  { left: "57%", size: 13, delay: 7, duration: 16 },
  { left: "69%", size: 24, delay: 11, duration: 19 },
  { left: "81%", size: 15, delay: 5, duration: 15 },
  { left: "92%", size: 19, delay: 13, duration: 17 },
] as const;

export function FloatingHearts({ dense = false }: { dense?: boolean }) {
  const hearts = dense
    ? [...HEARTS, ...HEARTS.map((h) => ({ ...h, left: `calc(${h.left} + 5%)`, delay: h.delay + 6 }))]
    : HEARTS;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((h, i) => (
        <span
          key={i}
          className={cn(
            "absolute -bottom-10 animate-float-heart opacity-0",
            i % 2 === 0 ? "text-rose" : "text-champagne/80",
          )}
          style={{
            left: h.left,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
          }}
        >
          <Heart className="block" style={{ width: h.size, height: h.size }} />
        </span>
      ))}
    </div>
  );
}

export function ScrapbookPage({
  page,
  children,
  denseHearts = false,
  celebrate,
  celebrateDelayMs = 0,
}: {
  page: number;
  children: ReactNode;
  denseHearts?: boolean;
  /** New Year confetti, fireworks and sparkles behind the page. */
  celebrate?: "soft" | "grand";
  celebrateDelayMs?: number;
}) {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <FloatingHearts dense={denseHearts} />
      {celebrate && <Celebration level={celebrate} delayMs={celebrateDelayMs} />}
      <FilmCamera className="pointer-events-none absolute -left-6 top-24 hidden h-28 w-36 -rotate-12 text-ivory/15 md:block" />
      <FilmCamera className="pointer-events-none absolute -right-4 bottom-32 hidden h-24 w-32 rotate-12 text-ivory/15 md:block" />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl animate-page-in flex-col items-center px-5 pb-32 pt-8 sm:px-8">
        <p className="mb-6 font-hand text-xl text-champagne/85">
          <span className="text-rose">♡</span> page {page} of 7{" "}
          <span className="text-rose">♡</span>
        </p>
        {children}
      </div>
    </main>
  );
}

export function PageNav({
  back,
  next,
  nextLabel = "Turn the page",
}: {
  back?: PagePath;
  next?: PagePath;
  nextLabel?: string;
}) {
  return (
    <nav className="mt-12 flex w-full flex-wrap items-center justify-center gap-4">
      {back && (
        <Link to={back} className="btn-paper">
          ← Back
        </Link>
      )}
      {next && (
        <Link to={next} className="btn-vintage">
          {nextLabel} →
        </Link>
      )}
    </nav>
  );
}

export function PageHeading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1
      className={cn(
        "max-w-3xl text-balance text-center text-4xl leading-tight text-ivory sm:text-5xl md:text-6xl",
        className,
      )}
    >
      {children}
    </h1>
  );
}
