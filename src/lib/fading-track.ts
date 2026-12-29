const LISTENING_LEVEL = 0.4;
const FADE_IN_SECONDS = 3;
const FADE_OUT_SECONDS = 1.2;
const LOOP_FADE_SECONDS = 4;
const FADE_STEP_MS = 40;

export interface FadingTrack {
  play: () => Promise<boolean>;
  pause: () => void;
  rewind: () => void;
  dispose: () => void;
}

export function createFadingTrack(source: string): FadingTrack {
  const audio = new Audio(source);
  audio.preload = "auto";

  const isLocalFile = source.startsWith("/");
  let context: AudioContext | null = null;
  let gain: GainNode | null = null;
  let level = 0;
  let fadeTimer = 0;
  let isWanted = false;
  let isNearEnd = false;
  let shouldRewind = false;

  const applyLevel = (value: number) => {
    level = value;
    if (context && gain) gain.gain.setTargetAtTime(value, context.currentTime, 0.02);
    else audio.volume = value;
  };

  const fadeTo = (target: number, seconds: number, onDone?: () => void) => {
    window.clearInterval(fadeTimer);
    const from = level;
    const startedAt = performance.now();
    fadeTimer = window.setInterval(() => {
      const progress = Math.min((performance.now() - startedAt) / (seconds * 1000), 1);
      applyLevel(from + (target - from) * progress);
      if (progress < 1) return;
      window.clearInterval(fadeTimer);
      onDone?.();
    }, FADE_STEP_MS);
  };

  const connect = () => {
    if (context || !isLocalFile || typeof AudioContext === "undefined") return;
    context = new AudioContext();
    gain = context.createGain();
    gain.gain.value = 0;
    context.createMediaElementSource(audio).connect(gain).connect(context.destination);
  };

  const beginPlayback = async () => {
    await Promise.all([context?.resume(), audio.play()]);
    if (isWanted) fadeTo(LISTENING_LEVEL, FADE_IN_SECONDS);
  };

  const fadeBeforeEnd = () => {
    const remaining = audio.duration - audio.currentTime;
    const isLongEnough = audio.duration > LOOP_FADE_SECONDS * 3;
    if (!isWanted || isNearEnd || !isLongEnough || remaining > LOOP_FADE_SECONDS) return;
    isNearEnd = true;
    fadeTo(0, Math.max(remaining - 0.2, 0.1));
  };

  const repeat = () => {
    isNearEnd = false;
    audio.currentTime = 0;
    if (isWanted) void beginPlayback().catch(() => undefined);
  };

  const pause = () => {
    isWanted = false;
    isNearEnd = false;
    fadeTo(0, FADE_OUT_SECONDS, () => audio.pause());
  };

  audio.addEventListener("timeupdate", fadeBeforeEnd);
  audio.addEventListener("ended", repeat);

  return {
    play: async () => {
      isWanted = true;
      connect();
      if (shouldRewind) {
        audio.currentTime = 0;
        shouldRewind = false;
        isNearEnd = false;
      }
      if (audio.paused) applyLevel(0);
      try {
        await beginPlayback();
        return true;
      } catch {
        isWanted = false;
        return false;
      }
    },
    pause,
    rewind: () => {
      shouldRewind = true;
    },
    dispose: () => {
      audio.removeEventListener("timeupdate", fadeBeforeEnd);
      audio.removeEventListener("ended", repeat);
      isWanted = false;
      fadeTo(0, audio.paused ? 0.05 : 0.6, () => {
        audio.pause();
        audio.removeAttribute("src");
        void context?.close();
      });
    },
  };
}
