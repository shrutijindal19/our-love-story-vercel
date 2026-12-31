import { createFileRoute, Link } from "@tanstack/react-router";

import { Polaroid, ScrapbookPage } from "@/components/scrapbook";
import { WELCOME_CAPTIONS } from "@/lib/content";
import { PHOTOS } from "@/lib/media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy New Year Baby ❤️" },
      { name: "description", content: "Another year, another chapter of us." },
      { property: "og:title", content: "Happy New Year Baby ❤️" },
      { property: "og:description", content: "Another year, another chapter of us." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Welcome,
});

const TILTS = {
  top: [-6, 2, 5],
  bottom: [5, -3, -6],
} as const;

function PolaroidRow({ row }: { row: "top" | "bottom" }) {
  const photos = row === "top" ? PHOTOS.welcomeTop : PHOTOS.welcomeBottom;
  const offset = row === "top" ? 0 : 3;
  return (
    <div
      data-testid={`welcome-row-${row}`}
      className="flex w-full items-start justify-center gap-3 sm:gap-8"
    >
      {photos.map((src, i) => (
        <Polaroid
          key={src}
          src={src}
          alt={`A photo of the two of us (${offset + i + 1} of 6)`}
          caption={WELCOME_CAPTIONS[row][i] ?? ""}
          rotate={TILTS[row][i] ?? 0}
          decoration={(i + offset) % 2 === 0 ? "tape" : "clip"}
          size="sm"
          priority={row === "top"}
          className={i === 1 ? "mt-4 animate-rise sm:mt-6" : "animate-rise"}
          style={{ animationDelay: `${(offset + i) * 0.12}s` }}
        />
      ))}
    </div>
  );
}

function Welcome() {
  return (
    <ScrapbookPage page={1} celebrate="soft">
      <PolaroidRow row="top" />

      <div className="my-8 text-center">
        <p className="font-script text-2xl text-champagne sm:text-3xl">with all my love</p>
        <h1 className="mt-1 animate-glow text-balance text-3xl leading-tight text-ivory text-glow sm:text-4xl md:text-5xl">
          Happy New Year Baby ❤️
        </h1>
        <p className="mt-2 font-hand text-2xl text-ivory/90 sm:text-3xl">
          Another year, another chapter of us...
        </p>
      </div>

      <PolaroidRow row="bottom" />

      <Link to="/surprise" className="btn-vintage mt-12">
        Open Your Surprise
      </Link>
    </ScrapbookPage>
  );
}
