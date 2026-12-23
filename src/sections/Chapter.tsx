import { useCallback, useEffect, useRef } from "react";
import Sequence, { type SequenceHandle } from "../components/Sequence";
import { useScrollProgress } from "../hooks/useScrollProgress";
import type { StoryChapter } from "../data/story";

type ChapterProps = {
   chapter: StoryChapter;
   isPinned: boolean;
   isStill: boolean;
   isActive: boolean;
   progress: number;
   onSelect: () => void;
};

const WAITING = 0.6;

const Chapter = (props: ChapterProps) => {
   const { chapter, isPinned, isStill, isActive, progress, onSelect } = props;
   const { label, title, text, frames, size, from, to } = chapter;
   const panelRef = useRef<HTMLElement>(null);
   const sequence = useRef<SequenceHandle>({ target: from });

   const play = useCallback(
      (amount: number) => {
         sequence.current.target = from + (to - from) * amount;
      },
      [from, to],
   );

   const follow = useCallback(
      (passing: number) => {
         if (!isPinned) play(isStill ? 0.7 : Math.min(1, passing * 1.5));
      },
      [isPinned, isStill, play],
   );

   useScrollProgress(panelRef, "passing", follow);

   useEffect(() => {
      if (isPinned) play(isActive || progress > 0 ? progress : WAITING);
   }, [isPinned, isActive, play, progress]);

   return (
      <article
         ref={panelRef}
         className={`panel chapter ${isActive || !isPinned ? "is-active" : ""}`}
      >
         <Sequence frames={frames} width={size} height={size} handle={sequence} />
         <div className="chapter-copy">
            <h3>{title}</h3>
            <p>{text}</p>
         </div>
         {isPinned && isActive && (
            <span
               className="chapter-progress"
               style={{ transform: `scaleX(${progress})` }}
            />
         )}
         {isPinned && (
            <button
               type="button"
               className="chapter-button"
               aria-expanded={isActive}
               aria-label={title}
               onClick={onSelect}
            >
               <span>{label}</span>
            </button>
         )}
      </article>
   );
};

export default Chapter;
