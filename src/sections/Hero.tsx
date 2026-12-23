import { useCallback, useEffect, useRef } from "react";
import OutLink from "../components/OutLink";
import Sequence, { type SequenceHandle } from "../components/Sequence";
import { FRAMES } from "../data/frames";
import { AVAILABILITY, STUDY_LINE } from "../data/availability";
import { LINKEDIN, RESUME } from "../data/links";
import { useIsNarrow, useIsStill } from "../hooks/useMotion";
import { useScrollProgress } from "../hooks/useScrollProgress";

const POINTER_SWING = 0.16;
const REST = 0.2;

const Hero = () => {
   const sectionRef = useRef<HTMLElement>(null);
   const sequence = useRef<SequenceHandle>({ target: REST });
   const motion = useRef({ scroll: 0, pointer: 0 });
   const isStill = useIsStill();
   const isNarrow = useIsNarrow();

   const aim = useCallback(() => {
      const { scroll, pointer } = motion.current;
      const swing = pointer * POINTER_SWING * (1 - scroll);
      sequence.current.target = Math.min(
         1,
         Math.max(0, REST + swing + scroll * (1 - REST)),
      );
   }, []);

   const follow = useCallback(
      (progress: number) => {
         if (isStill) return;
         motion.current.scroll = progress;
         sectionRef.current?.style.setProperty("--p", progress.toFixed(4));
         aim();
      },
      [aim, isStill],
   );

   useScrollProgress(sectionRef, "pinned", follow);

   useEffect(() => {
      if (isStill) return;
      const point = ({ clientX, pointerType }: globalThis.PointerEvent) => {
         if (pointerType !== "mouse") return;
         motion.current.pointer = (clientX / window.innerWidth) * 2 - 1;
         aim();
      };
      window.addEventListener("pointermove", point, { passive: true });
      return () => window.removeEventListener("pointermove", point);
   }, [aim, isStill]);

   return (
      <section ref={sectionRef} className="hero">
         <div className="hero-stage">
            <p className="hero-name" aria-hidden="true">
               {[..."Jaylou"].map((letter, index) => (
                  <span key={index}>{letter}</span>
               ))}
            </p>
            <Sequence
               frames={isNarrow ? FRAMES.heroSmall : FRAMES.hero}
               width={isNarrow ? 720 : 1512}
               height={isNarrow ? 720 : 1080}
               handle={sequence}
               className="hero-object"
               isEager
            />
            <div className="hero-copy">
               <h1>
                  I build AI systems,
                  <br />
                  software and games.
               </h1>
               <div className="hero-side">
                  <p>
                     I'm Jaylou Rasonabe, an AI and full-stack developer in Sydney,{" "}
                     {STUDY_LINE}.{" "}
                     <span className="hero-extra">
                        I also make websites and do data analytics.
                     </span>
                  </p>
                  <p className="availability">{AVAILABILITY}</p>
                  <p className="links">
                     <a className="button" href="#projects">
                        See my work
                     </a>
                     <OutLink label="Resume" href={RESUME} />
                     <OutLink {...LINKEDIN} />
                  </p>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Hero;
