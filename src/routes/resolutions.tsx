import { createFileRoute } from "@tanstack/react-router";

import { PageHeading, PageNav, ScrapbookPage, WaxSeal } from "@/components/scrapbook";
import { useUnlocked } from "@/hooks/use-unlocked";
import { RESOLUTIONS, RESOLUTIONS_HEADING } from "@/lib/content";

export const Route = createFileRoute("/resolutions")({
  head: () => ({
    meta: [
      { title: RESOLUTIONS_HEADING },
      { name: "description", content: "My promises to you for the New Year." },
      { property: "og:title", content: RESOLUTIONS_HEADING },
      { property: "og:description", content: "My promises to you for the New Year." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Resolutions,
});

const STRIPES =
  "bg-[repeating-linear-gradient(135deg,var(--burgundy)_0_14px,var(--paper)_14px_28px,var(--coffee)_28px_42px,var(--paper)_42px_56px)]";

function Resolutions() {
  const unlocked = useUnlocked();
  if (!unlocked) return null;

  return (
    <ScrapbookPage page={6}>
      <PageHeading>{RESOLUTIONS_HEADING}</PageHeading>

      <div className="relative mt-14 w-full max-w-2xl">
        {/* vintage envelope peeking out behind the page, as on the letter */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-3 -bottom-6 top-16 rotate-1 animate-rise rounded-sm bg-envelope shadow-polaroid sm:-inset-x-8"
        >
          <div className={`absolute inset-x-0 top-0 h-3 opacity-70 ${STRIPES}`} />
          <div className={`absolute inset-x-0 bottom-0 h-3 opacity-70 ${STRIPES}`} />
        </div>

        <article
          data-testid="resolutions-letter"
          className="relative origin-top -rotate-1 animate-unfold bg-letter px-6 pb-16 pt-24 shadow-polaroid [animation-delay:0.55s] sm:px-14 sm:pt-12"
        >
          <span aria-hidden="true" className="letter-creases animate-crease [animation-delay:1.6s]" />
          <div aria-hidden="true" className="absolute right-5 top-5 flex items-center sm:right-8">
            <span className="-mr-4 flex h-16 w-16 rotate-12 items-center justify-center rounded-full border-2 border-dashed border-coffee/40 text-center font-serif text-[0.6rem] uppercase leading-tight tracking-widest text-coffee/50">
              with love
              <br />
              2027
            </span>
            <span className="flex h-16 w-13 -rotate-3 items-center justify-center border-4 border-dotted border-letter bg-dusty-pink text-2xl text-burgundy outline-1 outline-coffee/20">
              ♡
            </span>
          </div>

          <ol className="space-y-5 font-hand text-[1.7rem] leading-snug text-coffee sm:text-3xl">
            {RESOLUTIONS.map((resolution, i) => (
              <li
                key={resolution}
                className="flex animate-ink-in items-baseline gap-3"
                style={{ animationDelay: `${1.8 + i * 0.5}s` }}
              >
                <span className="w-8 shrink-0 font-script text-4xl text-burgundy">{i + 1}.</span>
                <span className="min-w-0">{resolution}</span>
              </li>
            ))}
          </ol>

          <WaxSeal className="absolute -bottom-7 left-1/2 -translate-x-1/2 rotate-6" />
        </article>
      </div>

      <PageNav back="/memories" next="/forever" nextLabel="One last thing" />
    </ScrapbookPage>
  );
}
