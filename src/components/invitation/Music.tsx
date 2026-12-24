import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { wedding } from "@/config/wedding";

type MusicState = {
  available: boolean;
  playing: boolean;
  /** Call from a tap or click so browsers allow playback. */
  start: () => void;
  toggle: () => void;
};

const MusicContext = createContext<MusicState>({
  available: false,
  playing: false,
  start: () => {},
  toggle: () => {},
});

const FADE_MS = 2500;
const FADE_STEP_MS = 50;

export function MusicProvider({ children }: { children: ReactNode }) {
  const src: string | null = wedding.music.src;
  const targetVolume: number = wedding.music.volume;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [playing, setPlaying] = useState(false);

  const stopFade = useCallback(() => {
    if (fadeRef.current) clearInterval(fadeRef.current);
    fadeRef.current = null;
  }, []);

  useEffect(() => {
    if (!src) return;
    const audio = new Audio();
    audio.src = src;
    audio.loop = true;
    audio.preload = "none";
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audioRef.current = audio;
    return () => {
      stopFade();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, [src, stopFade]);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    stopFade();
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        const step = targetVolume / (FADE_MS / FADE_STEP_MS);
        fadeRef.current = setInterval(() => {
          const next = Math.min(targetVolume, audio.volume + step);
          audio.volume = next;
          if (next >= targetVolume) stopFade();
        }, FADE_STEP_MS);
      })
      .catch(() => {
        // Playback was blocked; the music button lets the guest start it.
        audio.volume = targetVolume;
        setPlaying(false);
      });
  }, [stopFade, targetVolume]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) start();
    else {
      stopFade();
      audio.pause();
    }
  }, [start, stopFade]);

  const value = useMemo(
    () => ({ available: Boolean(src), playing, start, toggle }),
    [src, playing, start, toggle],
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  return useContext(MusicContext);
}

export function MusicButton() {
  const { available, playing, toggle } = useMusic();
  if (!available) return null;
  const Icon = playing ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      data-testid="music-toggle"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause the nasheed" : "Play the nasheed"}
      title={playing ? "Pause the nasheed" : "Play the nasheed"}
      className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/55 text-gold-light transition duration-300 hover:border-gold hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <Icon className="size-4" aria-hidden="true" />
    </button>
  );
}
