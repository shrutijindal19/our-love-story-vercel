import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { MUSIC_URL } from "@/lib/media";

/** Lives in the root layout, so the song keeps playing from page to page. */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  // Browsers only allow sound after a tap or key press: start on the first one.
  useEffect(() => {
    const start = (event: Event) => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      const audio = audioRef.current;
      if (!audio) return;
      // A tap on the player itself is handled by its own buttons.
      if (event.target instanceof Node && boxRef.current?.contains(event.target)) return;
      audio.volume = 0.5;
      void audio.play().catch(() => {});
    };
    window.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.5;
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  const buttonClass =
    "flex h-9 w-9 items-center justify-center rounded-full text-coffee transition-colors hover:bg-dusty-pink/40 focus-visible:outline-2 focus-visible:outline-burgundy";

  return (
    <div
      ref={boxRef}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full border border-dashed border-coffee/40 bg-paper/95 py-1.5 pl-3 pr-1.5 shadow-note"
    >
      <audio
        ref={audioRef}
        src={MUSIC_URL}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <Music
        className={`h-4 w-4 text-burgundy ${playing && !muted ? "animate-heartbeat" : ""}`}
        aria-hidden="true"
      />
      <span className="mr-1 hidden font-hand text-lg text-coffee sm:inline">our song</span>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className={buttonClass}
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute music" : "Mute music"}
        aria-pressed={muted}
        className={buttonClass}
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
