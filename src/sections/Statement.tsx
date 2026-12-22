import { useCallback, useRef, type CSSProperties } from "react";
import { SKILLS, STATEMENT } from "../data/skills";
import { useScrollProgress } from "../hooks/useScrollProgress";

const Statement = () => {
   const textRef = useRef<HTMLParagraphElement>(null);
   const words = STATEMENT.split(" ");

   const follow = useCallback((progress: number) => {
      textRef.current?.style.setProperty("--p", progress.toFixed(4));
   }, []);

   useScrollProgress(textRef, "passing", follow);

   return (
      <section className="statement" aria-labelledby="what-i-do">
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
         <h2 id="what-i-do" className="small-title">
            What I can build for you
         </h2>
         <ul className="skills" data-reveal>
            {SKILLS.map(({ title, text, projects }) => (
               <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <p className="skill-projects">
                     {projects.map(({ label, href }) => (
                        <a key={label} href={href}>
                           {label}
                        </a>
                     ))}
                  </p>
               </li>
            ))}
         </ul>
      </section>
   );
};

export default Statement;
