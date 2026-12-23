import type { CSSProperties } from "react";
import { CLIPFARM_COMMITS, CLIPFARM_TOTAL } from "../data/speed";

const BUSIEST = Math.max(...CLIPFARM_COMMITS);

const Speed = () => (
   <section id="speed" className="speed">
      <div className="section-head" data-reveal>
         <h2>Fast, lean and tested</h2>
         <p>I decide what to build and how it fits together. AI helps me write it, and tests check it.</p>
      </div>
      <div className="speed-grid">
         <article className="panel speed-days" data-reveal>
            <div>
               <p className="figure">10 days</p>
               <h3>From an empty folder to a working ClipFarm</h3>
               <p>
                  For you, that means trying a real version early, and changing it while changes
                  are still cheap.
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
                     />
                  ))}
               </div>
               <figcaption>
                  <span>Day 1</span>
                  <span>{CLIPFARM_TOTAL} updates</span>
                  <span>Day 10</span>
               </figcaption>
            </figure>
         </article>
         <article className="panel" data-reveal>
            <p className="figure">700+ tests</p>
            <div>
               <h3>So a new feature doesn't break an old one</h3>
               <p>They run against ClipFarm's backend and web app, and flag a problem before a user does.</p>
            </div>
         </article>
         <article className="panel" data-reveal>
            <p className="figure">3 hours</p>
            <div>
               <h3>From an idea to a game you can play</h3>
               <p>Let Go was playable the same day. You find out early if an idea is worth more.</p>
            </div>
         </article>
      </div>
   </section>
);

export default Speed;
