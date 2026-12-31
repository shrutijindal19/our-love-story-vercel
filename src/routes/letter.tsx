import { createFileRoute } from "@tanstack/react-router";

import { PageHeading, PageNav, ScrapbookPage, WaxSeal } from "@/components/scrapbook";
import { useUnlocked } from "@/hooks/use-unlocked";
import { LETTER } from "@/lib/content";

export const Route = createFileRoute("/letter")({
  head: () => ({
    meta: [
      { title: LETTER.heading },
      { name: "description", content: "A handwritten letter, just for you." },
      { property: "og:title", content: LETTER.heading },
      { property: "og:description", content: "A handwritten letter, just for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Letter,
});

function Letter() {
  const unlocked = useUnlocked();
  if (!unlocked) return null;

  return (
    <ScrapbookPage page={4}>
      <PageHeading>{LETTER.heading}</PageHeading>

      <div className="relative mt-14 w-full max-w-2xl">
        {/* vintage envelope peeking out behind the letter */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-3 -bottom-6 top-16 rotate-1 animate-rise rounded-sm bg-envelope shadow-polaroid sm:-inset-x-8"
        >
          <div className="absolute inset-x-0 top-0 h-3 bg-[repeating-linear-gradient(135deg,var(--burgundy)_0_14px,var(--paper)_14px_28px,var(--coffee)_28px_42px,var(--paper)_42px_56px)] opacity-70" />
          <div className="absolute inset-x-0 bottom-0 h-3 bg-[repeating-linear-gradient(135deg,var(--burgundy)_0_14px,var(--paper)_14px_28px,var(--coffee)_28px_42px,var(--paper)_42px_56px)] opacity-70" />
        </div>

        <article
          data-testid="love-letter"
          className="relative origin-top -rotate-1 animate-unfold bg-letter px-6 pb-16 pt-24 shadow-polaroid [animation-delay:0.55s] sm:px-14 sm:pt-12"
        >
          <span aria-hidden="true" className="letter-creases animate-crease [animation-delay:1.6s]" />
          {/* stamp + postmark */}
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

          <p
            className="animate-ink-in font-script text-4xl text-burgundy sm:text-5xl"
            style={{ animationDelay: "1.7s" }}
          >
            {LETTER.greeting}
          </p>

          <div className="mt-6 space-y-0 font-hand text-2xl leading-[2.1rem] text-coffee sm:text-[1.7rem]">
            {LETTER.paragraphs.map((paragraph, i) => (
              <p
                key={paragraph}
                className="animate-ink-in pb-[2.1rem]"
                style={{ animationDelay: `${2.3 + i * 0.6}s` }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <p
            className="mt-2 animate-ink-in text-right font-script text-4xl text-burgundy"
            style={{ animationDelay: `${2.5 + LETTER.paragraphs.length * 0.6}s` }}
          >
            {LETTER.signOff}
          </p>

          <WaxSeal className="absolute -bottom-7 left-1/2 -translate-x-1/2 rotate-6" />
        </article>
      </div>

      <PageNav back="/passcode" next="/memories" nextLabel="Our memories" />
    </ScrapbookPage>
  );
}
