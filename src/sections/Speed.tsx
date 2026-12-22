import type { CSSProperties } from "react";
import { CLIPFARM_COMMITS, CLIPFARM_TOTAL } from "../data/speed";

const BUSIEST = Math.max(...CLIPFARM_COMMITS);

const Speed = () => (
   <section id="speed" className="speed">
      <div className="section-head" data-reveal>
         <h2>Built fast, on a small budget</h2>
         <p>
            I decide what to build and how it fits together. AI writes code
            alongside me, and automated tests check it.
         </p>
      </div>
      <div className="speed-grid">
         <article className="panel speed-days" data-reveal>
            <div>
               <p className="figure">10 days</p>
               <h3>ClipFarm, from first commit to working app</h3>
               <p>
                  Backend and web app together, about 40,000 lines of code.
               </p>
            </div>
            <figure>
               <div className="bars" aria-hidden="true">
                  {CLIPFARM_COMMITS.map((count, index) => (
                     <span
                        key={index}
                        className={count === BUSIEST ? "is-busiest" : ""}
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
               <figcaption>
                  {CLIPFARM_TOTAL} commits, {BUSIEST} on the busiest day
               </figcaption>
            </figure>
         </article>
         <article className="panel speed-plan" data-reveal>
            <p className="figure">1 Claude Pro plan</p>
            <div>
               <h3>All the AI help ClipFarm needed</h3>
               <p>One ordinary subscription, no big AI bill.</p>
            </div>
         </article>
         <article className="panel speed-tests" data-reveal>
            <p className="figure">700+ tests</p>
            <div>
               <h3>Written for ClipFarm along the way</h3>
               <p>Speed only counts if it keeps working.</p>
            </div>
         </article>
         <article className="panel speed-hours" data-reveal>
            <p className="figure">3 hours</p>
            <div>
               <h3>To build Let Go's core game</h3>
               <p>
                  The first version was playable in 3 minutes. Then came the
                  hardening and an online leaderboard.
               </p>
            </div>
         </article>
         <article className="panel speed-tokens" data-reveal>
            <p className="figure">97% cached</p>
            <div>
               <h3>How Let Go stayed cheap</h3>
               <p>
                  The core game took about 100M AI tokens. A 97% cache hit rate means
                  most of what the AI read was reused at a fraction of the price.
               </p>
            </div>
         </article>
      </div>
   </section>
);

export default Speed;
