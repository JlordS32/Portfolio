import { useCallback, useRef, useState } from "react";
import Swipe from "../components/Swipe";
import { STORY } from "../data/story";
import { useIsNarrow, useIsStill } from "../hooks/useMotion";
import { useScrollProgress } from "../hooks/useScrollProgress";
import Chapter from "./Chapter";

const Story = () => {
   const sectionRef = useRef<HTMLElement>(null);
   const [position, setPosition] = useState(0);
   const isStill = useIsStill();
   const isNarrow = useIsNarrow();
   const isPinned = !isStill && !isNarrow;
   const active = Math.min(STORY.length - 1, Math.floor(position));

   const follow = useCallback(
      (progress: number) =>
         setPosition(Math.round(progress * STORY.length * 60) / 60),
      [],
   );

   useScrollProgress(sectionRef, "pinned", follow);

   const select = (index: number) => {
      const section = sectionRef.current!;
      const travel = section.offsetHeight - window.innerHeight;
      window.scrollTo({
         top: section.offsetTop + ((index + 0.45) / STORY.length) * travel,
         behavior: "smooth",
      });
   };

   return (
      <section
         id="about"
         ref={sectionRef}
         className={`story ${isPinned ? "is-pinned" : ""}`}
      >
         <div className="story-stage">
            <div className="section-head">
               <h2>From a brick phone to AI</h2>
               <p>How a kid with no internet ended up building with it.</p>
            </div>
            <Swipe className="chapters" label="Story chapters">
               {STORY.map((chapter, index) => (
                  <Chapter
                     key={chapter.title}
                     chapter={chapter}
                     isPinned={isPinned}
                     isStill={isStill}
                     isActive={index === active}
                     progress={Math.min(1, Math.max(0, position - index))}
                     onSelect={() => select(index)}
                  />
               ))}
            </Swipe>
         </div>
      </section>
   );
};

export default Story;
