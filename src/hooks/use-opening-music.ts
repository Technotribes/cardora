"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createFadingTrack, type FadingTrack } from "@/lib/fading-track";

export function useOpeningMusic(source: string) {
  const trackRef = useRef<FadingTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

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

  return { isPlaying, start, stop, restartOnNextPlay };
}
