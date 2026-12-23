import { useCallback, useRef, type CSSProperties } from "react";
import { STATEMENT } from "../data/skills";
import { useScrollProgress } from "../hooks/useScrollProgress";

const Statement = () => {
   const textRef = useRef<HTMLParagraphElement>(null);
   const words = STATEMENT.split(" ");

   const follow = useCallback((progress: number) => {
      textRef.current?.style.setProperty("--p", progress.toFixed(4));
   }, []);

   useScrollProgress(textRef, "passing", follow);

   return (
      <section className="statement">
         <p ref={textRef} className="statement-text">
            {words.map((word, index) => (
               <span
                  key={index}
                  style={{ "--at": index / words.length } as CSSProperties}
               >
                  {word}{" "}
               </span>
            ))}
         </p>
      </section>
   );
};

export default Statement;
