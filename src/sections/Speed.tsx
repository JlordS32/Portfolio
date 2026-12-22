import type { CSSProperties } from "react";
import { CLIPFARM_COMMITS, CLIPFARM_TOTAL } from "../data/speed";

const BUSIEST = Math.max(...CLIPFARM_COMMITS);

const Speed = () => (
   <section id="speed" className="speed">
      <div className="section-head" data-reveal>
         <h2>Built fast, on a small budget</h2>
         <p>
            I plan the work, AI writes alongside me, and tests keep it honest. That
            gets a real product out in days.
         </p>
      </div>
      <div className="speed-grid">
         <article className="panel speed-days" data-reveal>
            <div>
               <p className="figure">10 days</p>
               <h3>ClipFarm, from first commit to working app</h3>
               <p>
                  Backend and web app together: about 40,000 lines of code and more
                  than 700 automated tests.
               </p>
            </div>
            <figure>
               <div className="bars" aria-hidden="true">
                  {CLIPFARM_COMMITS.map((count, index) => (
                     <span
                        key={index}
                        style={
                           {
                              "--tall": count / BUSIEST,
                              "--at": index,
                           } as CSSProperties
                        }
                     >
                        {count}
                     </span>
                  ))}
               </div>
               <figcaption>{CLIPFARM_TOTAL} commits, day by day</figcaption>
            </figure>
         </article>
         <article className="panel speed-plan" data-reveal>
            <p className="figure">1 Claude Pro plan</p>
            <div>
               <h3>All the AI help ClipFarm needed</h3>
               <p>One ordinary subscription, no big AI bill.</p>
            </div>
         </article>
         <article className="panel speed-hours" data-reveal>
            <p className="figure">3 hours</p>
            <div>
               <h3>Let Go's core game</h3>
               <p>It was playable after 3 minutes.</p>
            </div>
         </article>
         <article className="panel speed-tokens" data-reveal>
            <p className="figure">100M tokens</p>
            <div>
               <h3>Roughly what that core game took</h3>
               <p>
                  Tokens are the text an AI reads and writes, and what you pay for.
               </p>
            </div>
         </article>
         <article className="panel speed-cache" data-reveal>
            <p className="figure">97%</p>
            <div>
               <h3>Cache hit rate on Let Go</h3>
               <p>
                  Nearly everything the AI read was reused instead of paid for again
                  at full price.
               </p>
            </div>
         </article>
      </div>
   </section>
);

export default Speed;
