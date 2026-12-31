import { createFileRoute, Link } from "@tanstack/react-router";

import { Heart, Polaroid, ScrapbookPage } from "@/components/scrapbook";
import { useUnlocked } from "@/hooks/use-unlocked";
import { PHOTOS } from "@/lib/media";

export const Route = createFileRoute("/forever")({
  head: () => ({
    meta: [
      { title: "I love you so much my dobu ❤️" },
      { name: "description", content: "Here's to another year of loving you." },
      { property: "og:title", content: "I love you so much my dobu ❤️" },
      { property: "og:description", content: "Here's to another year of loving you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Forever,
});

function Forever() {
  const unlocked = useUnlocked();
  if (!unlocked) return null;

  return (
    <ScrapbookPage page={7} denseHearts celebrate="grand" celebrateDelayMs={2600}>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Heart className="h-12 w-12 animate-heartbeat text-rose" />

        <h1
          className="mt-6 animate-page-in text-balance text-5xl leading-tight text-ivory text-glow sm:text-6xl md:text-7xl"
          style={{ animationDelay: "0.4s", animationDuration: "1.8s" }}
        >
          I love you so much my dobu ❤️
        </h1>

        <p
          className="mt-6 max-w-2xl animate-page-in text-balance font-hand text-3xl leading-snug text-champagne sm:text-4xl"
          style={{ animationDelay: "1.8s", animationDuration: "1.8s" }}
        >
          Here's to another year of loving you, choosing you and making beautiful memories together.
        </p>

        <div className="mt-12 animate-page-in" style={{ animationDelay: "3.2s", animationDuration: "1.8s" }}>
          <Polaroid
            src={PHOTOS.finalPolaroid}
            alt="The two of us, welcoming the New Year"
            caption="you & me, 2027 ♡"
            rotate={-3}
            className="w-64 sm:w-72"
          />
        </div>

        <p
          className="mt-12 animate-page-in font-script text-5xl text-ivory text-glow sm:text-6xl"
          style={{ animationDelay: "4.6s", animationDuration: "2s" }}
        >
          Happy New Year, my love
        </p>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-page-in"
          style={{ animationDelay: "5.6s", animationDuration: "1.5s" }}
        >
          <Link to="/resolutions" className="btn-paper">
            ← Back
          </Link>
          <Link to="/" className="btn-paper">
            Read our story again ♡
          </Link>
        </div>
      </div>
    </ScrapbookPage>
  );
}
