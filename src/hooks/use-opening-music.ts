"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createFadingTrack, type FadingTrack } from "@/lib/fading-track";

const FIRST_GESTURES = ["click", "keyup"] as const;

export function useOpeningMusic(source: string, { startsOnArrival = false } = {}) {
  const trackRef = useRef<FadingTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(startsOnArrival);
  const [isAwaitingGesture, setIsAwaitingGesture] = useState(startsOnArrival);

  useEffect(() => {
    const track = createFadingTrack(source);
    trackRef.current = track;
    return () => {
      track.dispose();
      trackRef.current = null;
      setIsPlaying(false);
    };
  }, [source]);

  useEffect(() => {
    if (!startsOnArrival) return;
    let hasEnded = false;

    const stopListening = () => {
      hasEnded = true;
      FIRST_GESTURES.forEach((gesture) => document.removeEventListener(gesture, attempt));
    };
    const attempt = () => {
      void trackRef.current?.play().then((hasStarted) => {
        if (!hasStarted || hasEnded) return;
        stopListening();
        setIsAwaitingGesture(false);
      });
    };

    setIsPlaying(true);
    setIsAwaitingGesture(true);
    FIRST_GESTURES.forEach((gesture) => document.addEventListener(gesture, attempt));
    attempt();
    return stopListening;
  }, [source, startsOnArrival]);

  useEffect(() => {
    if (!isPlaying) return;
    const followVisibility = () => {
      if (document.hidden) trackRef.current?.pause();
      else void trackRef.current?.play();
    };
    document.addEventListener("visibilitychange", followVisibility);
    return () => document.removeEventListener("visibilitychange", followVisibility);
  }, [isPlaying]);

  const start = useCallback(() => {
    setIsPlaying(true);
    void trackRef.current?.play().then((hasStarted) => {
      if (!hasStarted) setIsPlaying(false);
    });
  }, []);

  const stop = useCallback(() => {
    setIsPlaying(false);
    trackRef.current?.pause();
  }, []);

  const restartOnNextPlay = useCallback(() => {
    stop();
    trackRef.current?.rewind();
  }, [stop]);

  const toggle = isPlaying && !isAwaitingGesture ? stop : start;

  return { isPlaying, start, stop, toggle, restartOnNextPlay };
}
