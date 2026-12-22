type HeroProps = { isPlaying: boolean; canPlay: boolean; onPlay: () => void };

const Hero = ({ isPlaying, canPlay, onPlay }: HeroProps) => (
   <section className={`hero ${isPlaying ? "is-playing" : ""}`} data-shape>
      <p className="hero-fallback" aria-hidden="true">
         Jaylou
      </p>
      <div className="hero-copy" inert={isPlaying}>
         <h1>
            <span className="visually-hidden">Jaylou Rasonabe. </span>I build AI,
            software and games.
         </h1>
         <div className="hero-side">
            <p>
               I also make websites and do data analytics. I'm studying Computer
               Science (Honours) at UTS in Sydney, majoring in AI.
            </p>
            <div className="actions">
               <a className="button" href="#projects">
                  See my projects
               </a>
               <button
                  type="button"
                  className="text-button"
                  onClick={onPlay}
                  disabled={!canPlay}
               >
                  Play Snake
               </button>
            </div>
         </div>
      </div>
   </section>
);

export default Hero;
