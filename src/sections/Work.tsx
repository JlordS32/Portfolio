import portrait from "../assets/img/jaylou.webp";
import Tilt from "../components/Tilt";
import { RESPONSIBILITIES, TOOLS } from "../data/story";

const Work = () => (
   <section id="work" className="paper work">
      <h2 className="project-title" data-scroll>
         Work
      </h2>
      <div className="work-grid">
         <Tilt className="portrait">
            <img src={portrait} alt="Jaylou outdoors, wearing glasses and a checked shirt" loading="lazy" />
         </Tilt>
         <div className="job" data-reveal>
            <h3>IT Support Technician</h3>
            <p className="lead">
               <a className="link" href="https://pacificdata.solutions/" target="_blank" rel="noopener noreferrer">
                  Pacific Data Solutions
               </a>
               , since January 2023
            </p>
            <ul>
               {RESPONSIBILITIES.map((item) => (
                  <li key={item}>{item}</li>
               ))}
            </ul>
         </div>
      </div>
      <div className="tools">
         <h2 data-reveal>What I work with</h2>
         <dl>
            {TOOLS.map(({ area, names }) => (
               <div key={area} data-reveal>
                  <dt>{area}</dt>
                  <dd>{names}</dd>
               </div>
            ))}
         </dl>
      </div>
   </section>
);

export default Work;
