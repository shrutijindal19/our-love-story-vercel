import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Heart, PageHeading, PageNav, ScrapbookPage, WashiTape } from "@/components/scrapbook";

export const Route = createFileRoute("/surprise")({
  head: () => ({
    meta: [
      { title: "Are you ready for a surprise?" },
      { name: "description", content: "Something special is waiting for you." },
      { property: "og:title", content: "Are you ready for a surprise?" },
      { property: "og:description", content: "Something special is waiting for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Surprise,
});

const NO_MESSAGES = [
  "Hehe, nice try 🙈 You can't say no to me!",
  "Are you suuure? Think again, baby...",
  "Wrong button, mister! Try the other one ❤️",
  "I'll wait right here until you say yes 🥺",
];

function Surprise() {
  const [noCount, setNoCount] = useState(0);
  const message = noCount > 0 ? NO_MESSAGES[(noCount - 1) % NO_MESSAGES.length] : null;

  return (
    <ScrapbookPage page={2}>
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative w-full max-w-xl -rotate-1 bg-paper px-6 py-14 text-center shadow-polaroid sm:px-12">
          <WashiTape className="-top-3.5 left-8 -rotate-6" />
          <WashiTape className="-top-3.5 right-8 rotate-6" />
          <Heart className="mx-auto mb-4 h-8 w-8 animate-heartbeat text-dusty-pink" />
          <PageHeading className="text-burgundy">Are you ready for a surprise?</PageHeading>
          <p className="mt-4 font-hand text-2xl text-coffee">choose wisely, my love...</p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/passcode" className="btn-vintage">
              YES ❤️
            </Link>
            <button
              key={noCount}
              type="button"
              onClick={() => setNoCount((n) => n + 1)}
              className={`btn-paper ${noCount > 0 ? "animate-wiggle" : ""}`}
            >
              NO 🙈
            </button>
          </div>

          <p
            role="status"
            aria-live="polite"
            className="mt-8 min-h-10 font-hand text-2xl text-burgundy sm:text-3xl"
          >
            {message && (
              <span key={noCount} className="inline-block animate-rise">
                {message}
              </span>
            )}
          </p>
        </div>
      </div>
      <PageNav back="/" />
    </ScrapbookPage>
  );
}
