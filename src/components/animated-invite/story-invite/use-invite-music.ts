import { useCallback } from "react";
import { useMusicPlayer } from "@/hooks/use-music-player";
import { useTemplateMusic } from "@/hooks/use-template-music";

export function useInviteMusic(
  mood: Parameters<typeof useTemplateMusic>[0],
  uploadedTrack: string | null,
) {
  const ambient = useTemplateMusic(mood);
  const uploaded = useMusicPlayer(uploadedTrack);
  const { isPlaying, toggle } = uploadedTrack ? uploaded : ambient;

  const playUploadedTrack = useCallback(() => {
    if (uploadedTrack && !isPlaying) toggle();
  }, [uploadedTrack, isPlaying, toggle]);

  return { isPlaying, toggle, playUploadedTrack };
}
