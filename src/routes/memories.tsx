import { createFileRoute } from "@tanstack/react-router";

import { PageHeading, PageNav, Polaroid, ScrapbookPage } from "@/components/scrapbook";
import { useUnlocked } from "@/hooks/use-unlocked";
import { MEMORY_CAPTIONS } from "@/lib/content";
import { PHOTOS } from "@/lib/media";

export const Route = createFileRoute("/memories")({
  head: () => ({
    meta: [
      { title: "Some of Our Favourite Memories Together in 2026 ❤️" },
      { name: "description", content: "A Polaroid wall of our favourite moments of 2026." },
      { property: "og:title", content: "Some of Our Favourite Memories Together in 2026 ❤️" },
      { property: "og:description", content: "A Polaroid wall of our favourite moments of 2026." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Memories,
});

const ROTATIONS = [-6, 4, -3, 7, -5, 3];
const OFFSETS = ["sm:mt-0", "sm:mt-10", "sm:mt-2", "sm:mt-8", "sm:mt-0", "sm:mt-12"];

function Memories() {
  const unlocked = useUnlocked();
  if (!unlocked) return null;

  return (
    <ScrapbookPage page={5}>
      <PageHeading>Some of Our Favourite Memories Together in 2026 ❤️</PageHeading>
      <p className="mt-3 font-hand text-2xl text-champagne">every one of them, my favourite</p>

      <div className="mt-14 flex w-full flex-wrap items-start justify-center gap-x-8 gap-y-12 sm:gap-x-12">
        {PHOTOS.memories.map((src, i) => (
          <div
            key={src}
            className={`animate-rise ${OFFSETS[i % OFFSETS.length] ?? ""}`}
            style={{ animationDelay: `${0.3 + i * 0.45}s` }}
          >
            <Polaroid
              src={src}
              alt={MEMORY_CAPTIONS[i] || `Memory ${i + 1} of us`}
              caption={MEMORY_CAPTIONS[i] ?? ""}
              rotate={ROTATIONS[i % ROTATIONS.length] ?? 0}
              decoration={i % 3 === 1 ? "clip" : "tape"}
              className="w-60 sm:w-64"
            />
          </div>
        ))}
      </div>

      <PageNav back="/letter" next="/resolutions" nextLabel="Our 2027" />
    </ScrapbookPage>
  );
}
