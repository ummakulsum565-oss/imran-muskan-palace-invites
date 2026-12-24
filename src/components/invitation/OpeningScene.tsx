import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { wedding } from "@/config/wedding";
import { OrnamentDivider } from "./Ornaments";
import { MusicButton, useMusic } from "./Music";

const PalaceScene = lazy(() => import("./PalaceScene"));

export function OpeningScene({ onComplete }: { onComplete: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = prefersReducedMotion === true;
  const [sceneReady, setSceneReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const { start: startMusic } = useMusic();
  const handleReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const canvas = document.createElement("canvas");
    const supported = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    setWebglAvailable(supported);
    if (!supported) setSceneReady(true);
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!opening) return;
    const timer = setTimeout(onComplete, reducedMotion ? 250 : 2300);
    return () => clearTimeout(timer);
  }, [onComplete, opening, reducedMotion]);

  return (
    <motion.section
      className="fixed inset-0 z-50 min-h-svh overflow-hidden bg-emerald-deep text-ivory"
      aria-label="Wedding invitation entrance"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0.1 : 0.8 }}
    >
      <div className="palace-fallback absolute inset-0" aria-hidden="true" />
      {webglAvailable && (
        <div className="absolute inset-0" data-scene-ready={sceneReady ? "true" : undefined}>
          <Suspense fallback={null}>
            <PalaceScene opening={opening} reducedMotion={reducedMotion} onReady={handleReady} />
          </Suspense>
        </div>
      )}
      {!webglAvailable && <div data-scene-ready="true" className="absolute" />}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,var(--emerald-deep)_105%)] opacity-55" />
      <div className="absolute inset-x-0 top-0 h-56 bg-linear-to-b from-emerald-deep/90 via-emerald-deep/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-emerald-deep via-emerald-deep/70 to-transparent" />

      <MusicButton className="absolute top-4 right-4 z-20 sm:top-6 sm:right-6" />

      <div className="relative z-10 h-svh overflow-x-hidden overflow-y-auto">
        <motion.div
          className="flex min-h-full flex-col items-center justify-between px-5 py-6 text-center sm:px-10 sm:py-9"
          animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.035 : 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.75, ease: "easeInOut" }}
        >
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : 0.35, duration: 0.9 }}
          >
            <div className="flex items-center justify-center gap-3 px-12 text-[10px] leading-5 font-medium tracking-[0.24em] text-gold-light uppercase sm:px-36 sm:text-xs sm:tracking-[0.32em] lg:px-0">
              <span className="hidden h-px w-14 shrink-0 bg-gold/60 lg:block" />
              <span className="text-balance">A celebration of love, faith & forever</span>
              <span className="hidden h-px w-14 shrink-0 bg-gold/60 lg:block" />
            </div>
            <p
              className="mt-4 font-arabic text-2xl leading-[1.9] text-gold-light sm:mt-5 sm:text-3xl"
              dir="rtl"
              lang="ar"
            >
              {wedding.messages.greetingArabic}
            </p>
            <p className="mt-1 max-w-[17rem] text-[11px] leading-relaxed tracking-wide text-balance text-ivory/75 sm:max-w-md sm:text-xs">
              {wedding.messages.greetingEnglish}
            </p>
          </motion.div>

          <div className="entrance-veil relative isolate my-4 flex w-full max-w-5xl flex-col items-center">
            <motion.p
              className="mb-3 max-w-[17rem] text-[10px] leading-5 font-medium tracking-[0.24em] text-balance text-gold uppercase sm:max-w-none sm:text-xs sm:tracking-[0.34em]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reducedMotion ? 0 : 0.65, duration: 0.8 }}
            >
              {wedding.messages.announcement}
            </motion.p>
            <motion.p
              className="mb-4 max-w-[17rem] font-display text-lg leading-snug text-balance italic text-ivory/90 sm:mb-5 sm:max-w-none sm:text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 0.85, duration: 0.9 }}
            >
              {wedding.messages.invitation}
            </motion.p>

            <motion.h1
              className="gold-text flex flex-col items-center px-2 pb-[0.12em] font-display text-[clamp(2.5rem,min(17vw,8.5svh),4.75rem)] leading-[1.05] font-medium tracking-[-0.035em] sm:block sm:text-[clamp(3.5rem,min(9vw,15svh),7.8rem)]"
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: reducedMotion ? 0 : 1,
                duration: 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span>{wedding.couple.groomShort}</span>
              <span className="text-[0.42em] leading-none font-normal italic sm:mx-7 sm:inline-block sm:align-middle">
                &
              </span>
              <span>{wedding.couple.brideShort}</span>
            </motion.h1>
            <motion.div
              className="mt-3 w-56 text-gold sm:mt-5 sm:w-72 [@media(max-height:620px)]:hidden"
              initial={{ opacity: 0, scaleX: 0.4 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: reducedMotion ? 0 : 1.25, duration: 0.9 }}
            >
              <OrnamentDivider />
            </motion.div>
            <motion.p
              className="mt-3 text-[11px] tracking-[0.22em] text-ivory/85 uppercase sm:mt-4 sm:text-sm sm:tracking-[0.24em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 1.4, duration: 0.8 }}
            >
              {wedding.ceremony.displayDate} · {wedding.ceremony.city}
            </motion.p>
          </div>

          <motion.div
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : 1.55, duration: 0.85 }}
          >
            <button
              type="button"
              data-testid="open-invitation"
              disabled={!sceneReady || opening}
              onClick={() => {
                startMusic();
                setOpening(true);
              }}
              className="ornate-button group relative inline-flex min-h-13 items-center justify-center gap-4 overflow-hidden rounded-full border border-gold/70 bg-gold px-7 py-3.5 text-[10px] font-semibold tracking-[0.22em] text-emerald-deep shadow-gold transition duration-500 hover:-translate-y-0.5 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-70 sm:px-10 sm:text-xs"
            >
              <span>{sceneReady ? "OPEN YOUR INVITATION" : "PREPARING YOUR INVITATION"}</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-500 group-hover:rotate-45"
                aria-hidden="true"
              />
            </button>
            <span className="flex items-center gap-2 text-[9px] tracking-[0.24em] text-ivory/50 uppercase [@media(max-height:620px)]:hidden">
              Step inside <ArrowDown className="size-3 animate-bounce" aria-hidden="true" />
            </span>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
