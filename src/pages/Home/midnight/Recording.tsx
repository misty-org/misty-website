import { useEffect, useRef } from "react";
import { useStillLive } from "./use_live";

/**
 * A silent recording of the real app that loops while it's on screen. `name` is its file in `public/screenshots/home`,
 * and `alt` says what happens in it. Inside `StillLive` or with Reduce Motion on, only its poster frame shows.
 */
export function Recording({ name, alt, width, height }: { name: string; alt: string; width: number; height: number }) {
  const frozen = useStillLive();
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (frozen) return;
    const player = video.current;
    if (!player || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      // A browser may refuse to play, such as on low power. The first frame stays up.
      if (entry.isIntersecting) player.play().catch(() => {});
      else player.pause();
    }, { threshold: 0.25 });
    seen.observe(player);
    return () => seen.disconnect();
  }, [frozen]);
  const file = `/screenshots/home/${name}`;
  if (frozen) {
    return <img className="recording" src={`${file}.webp`} alt={alt} width={width} height={height} loading="lazy" />;
  }
  return (
    <video ref={video} className="recording" poster={`${file}.webp`} width={width} height={height} role="img" aria-label={alt} preload="none" muted loop playsInline disablePictureInPicture>
      <source src={`${file}.webm`} type='video/webm; codecs="av01.0.12M.08"' />
      <source src={`${file}.mp4`} type="video/mp4" />
    </video>
  );
}
