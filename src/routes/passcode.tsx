import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import { Heart, PageHeading, PageNav, ScrapbookPage } from "@/components/scrapbook";
import { PHOTOS } from "@/lib/media";
import { isCorrectPasscode, UNLOCK_KEY } from "@/lib/passcode";

export const Route = createFileRoute("/passcode")({
  head: () => ({
    meta: [
      { title: "A little secret before we begin..." },
      { name: "description", content: "Enter our secret code to open the scrapbook." },
      { property: "og:title", content: "A little secret before we begin..." },
      { property: "og:description", content: "Enter our secret code to open the scrapbook." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Passcode,
});

const ERRORS = [
  "Oops, that's not our little secret 🙈 Try again, my love.",
  "Hmm, not quite... think of us ❤️",
  "Nope! Have you forgotten already? 🥺",
];

const CODE_LENGTH = 6;
const HEART_PATH =
  "M100 176 C40 132 10 96 10 60 C10 30 32 12 58 12 C76 12 92 22 100 38 C108 22 124 12 142 12 C168 12 190 30 190 60 C190 96 160 132 100 176 Z";

/** Heart-shaped photo with a lace edge. */
function HeartFrame({ photo }: { photo: string }) {
  return (
    <svg
      viewBox="-22 -20 244 220"
      role="img"
      aria-label="The two of us in a heart frame"
      className="w-72 drop-shadow-[0_14px_18px_color-mix(in_oklab,var(--love-red-deep)_35%,transparent)] sm:w-96"
    >
      <defs>
        <clipPath id="heart-clip">
          <path d={HEART_PATH} />
        </clipPath>
      </defs>
      {/* lace scallops */}
      <path
        d={HEART_PATH}
        fill="none"
        className="stroke-love-red"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="0.1 19.4"
      />
      <path d={HEART_PATH} className="fill-love-red stroke-love-red" strokeWidth="14" strokeLinejoin="round" />
      <path
        d={HEART_PATH}
        fill="none"
        className="stroke-blush"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="0.1 9.7"
        transform="translate(100 94) scale(1.075) translate(-100 -94)"
      />
      <image
        href={photo}
        x="6"
        y="8"
        width="188"
        height="172"
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#heart-clip)"
      />
      <path d={HEART_PATH} fill="none" className="stroke-paper" strokeWidth="3" />
    </svg>
  );
}

function Passcode() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const press = useCallback(
    (digit: string) => {
      if (unlocked || code.length >= CODE_LENGTH) return;
      const next = code + digit;
      setWrong(false);
      if (next.length < CODE_LENGTH) {
        setCode(next);
        return;
      }
      if (isCorrectPasscode(next)) {
        setCode(next);
        window.sessionStorage.setItem(UNLOCK_KEY, "1");
        setUnlocked(true);
        window.setTimeout(() => void navigate({ to: "/letter" }), 1100);
      } else {
        setAttempts((n) => n + 1);
        setWrong(true);
        setCode("");
      }
    },
    [code, unlocked, navigate],
  );

  const erase = useCallback(() => {
    if (!unlocked) setCode((c) => c.slice(0, -1));
  }, [unlocked]);

  const clear = useCallback(() => {
    if (!unlocked) setCode("");
  }, [unlocked]);

  // typing on a real keyboard works too
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (/^[0-9]$/.test(event.key)) press(event.key);
      else if (event.key === "Backspace") erase();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press, erase]);

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "erase", "9", "0", "clear"];

  return (
    <ScrapbookPage page={3}>
      <PageHeading>A little secret before we begin...</PageHeading>
      <p className="mt-3 font-hand text-2xl text-champagne">six little numbers only we know</p>

      <div className="stripes-red mt-8 flex w-full flex-col items-center justify-center gap-8 rounded-3xl px-4 py-10 shadow-note sm:px-8 md:flex-row md:gap-12">
        <div className="animate-rise">
          <HeartFrame photo={PHOTOS.passcodeHeart} />
        </div>

        <div key={attempts} className={wrong ? "animate-shake" : ""}>
          <div className="scallop-red w-72 drop-shadow-[0_14px_18px_color-mix(in_oklab,var(--love-red-deep)_35%,transparent)] sm:w-80">
            <div className="rounded-2xl bg-love-red px-5 pb-6 pt-5">
              <h2 className="text-center text-lg tracking-[0.18em] text-paper">
                ENTER PASSCODE <span aria-hidden="true">🔒</span>
              </h2>

              <div
                role="group"
                aria-label={`Passcode, ${code.length} of ${CODE_LENGTH} digits entered`}
                className="mt-4 flex justify-center gap-2"
              >
                {Array.from({ length: CODE_LENGTH }, (_, i) => {
                  const digit = code[i];
                  return (
                    <span
                      key={i}
                      data-testid="passcode-slot"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-paper font-serif text-xl leading-none lining-nums text-love-red ring-2 ring-paper ring-offset-2 ring-offset-love-red"
                    >
                      {digit ?? <Heart className="h-3 w-3 text-love-red/30" />}
                    </span>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-4 gap-3">
                {keys.map((key) =>
                  key === "erase" ? (
                    <button
                      key={key}
                      type="button"
                      className="keypad-key"
                      aria-label="Delete last digit"
                      onClick={erase}
                      disabled={unlocked}
                    >
                      ⌫
                    </button>
                  ) : key === "clear" ? (
                    <button
                      key={key}
                      type="button"
                      className="keypad-key"
                      aria-label="Clear passcode"
                      onClick={clear}
                      disabled={unlocked}
                    >
                      ✕
                    </button>
                  ) : (
                    <button
                      key={key}
                      type="button"
                      className="keypad-key"
                      onClick={() => press(key)}
                      disabled={unlocked}
                    >
                      {key}
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-6 min-h-9 text-center font-hand text-2xl">
        {unlocked ? (
          <span className="text-champagne">Yay, you remembered! ❤️ Opening...</span>
        ) : wrong ? (
          <span className="text-ivory">{ERRORS[(attempts - 1) % ERRORS.length]}</span>
        ) : null}
      </p>

      <PageNav back="/surprise" />
    </ScrapbookPage>
  );
}
