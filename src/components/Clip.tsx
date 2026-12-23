import { useEffect, useRef, useState } from "react";
import { useIsStill } from "../hooks/useMotion";

type ClipProps = {
   src: string;
   poster: string;
   label: string;
   hasSound?: boolean;
};

const Clip = ({ src, poster, label, hasSound = false }: ClipProps) => {
   const videoRef = useRef<HTMLVideoElement>(null);
   const [isLoud, setIsLoud] = useState(false);
   const [isPaused, setIsPaused] = useState(false);
   const isStill = useIsStill();

   useEffect(() => {
      const video = videoRef.current!;
      if (isStill || isPaused) {
         video.pause();
         return;
      }
      const watcher = new IntersectionObserver(
         ([{ isIntersecting }]) => {
            if (isIntersecting) video.play().catch(() => {});
            else video.pause();
         },
         { threshold: 0.35 },
      );
      watcher.observe(video);
      return () => watcher.disconnect();
   }, [isPaused, isStill]);

   const toggleSound = () => {
      const video = videoRef.current!;
      if (!isLoud) {
         video.currentTime = 0;
         setIsPaused(false);
         video.muted = false;
         video.play().catch(() => {});
      } else {
         video.muted = true;
      }
      setIsLoud(!isLoud);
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
            playsInline
            preload="none"
         />
         <div className="clip-controls">
            {hasSound && (
               <button type="button" className="button" onClick={toggleSound}>
                  {isLoud ? "Mute" : "Watch with sound"}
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
      </>
   );
};

export default Clip;
