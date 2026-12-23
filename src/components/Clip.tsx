import { useEffect, useRef, useState } from "react";
import { useIsStill } from "../hooks/useMotion";
import Trailer from "./Trailer";

type ClipProps = {
   src: string;
   poster: string;
   label: string;
   hasTrailer?: boolean;
   startsAt?: number;
   endsAt?: number;
};

const Clip = ({ src, poster, label, hasTrailer = false, startsAt = 0, endsAt }: ClipProps) => {
   const videoRef = useRef<HTMLVideoElement>(null);
   const [isWatching, setIsWatching] = useState(false);
   const [isPaused, setIsPaused] = useState(false);
   const isStill = useIsStill();

   useEffect(() => {
      const video = videoRef.current!;
      if (isStill || isPaused || isWatching) {
         video.pause();
         return;
      }
      const watcher = new IntersectionObserver(
         ([{ isIntersecting }]) => {
            if (!isIntersecting) return video.pause();
            if (video.currentTime < startsAt) video.currentTime = startsAt;
            video.play().catch(() => {});
         },
         { threshold: 0.35 },
      );
      watcher.observe(video);
      return () => watcher.disconnect();
   }, [isPaused, isStill, isWatching, startsAt]);

   const repeat = () => {
      const video = videoRef.current!;
      if (endsAt && video.currentTime >= endsAt) video.currentTime = startsAt;
   };

   return (
      <>
         <video
            ref={videoRef}
            src={src}
            poster={poster}
            aria-label={label}
            muted
            loop
            onTimeUpdate={repeat}
            playsInline
            preload="none"
         />
         <div className="clip-controls">
            {hasTrailer && (
               <button type="button" className="button" onClick={() => setIsWatching(true)}>
                  Watch the trailer
               </button>
            )}
            {!isStill && (
               <button
                  type="button"
                  className="clip-pause"
                  aria-label={isPaused ? `Play ${label}` : `Pause ${label}`}
                  onClick={() => setIsPaused(!isPaused)}
               >
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                     <path d={isPaused ? "M3 1.5v9l7-4.5z" : "M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z"} fill="currentColor" />
                  </svg>
               </button>
            )}
         </div>
         {isWatching && (
            <Trailer src={src} poster={poster} label={label} onClose={() => setIsWatching(false)} />
         )}
      </>
   );
};

export default Clip;
