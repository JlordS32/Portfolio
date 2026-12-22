import portrait from "../assets/img/jaylou.webp";
import { TOOLS } from "../data/skills";
import { RESPONSIBILITIES } from "../data/story";

const Experience = () => (
   <section id="work" className="experience">
      <div className="portrait" data-reveal>
         <img
            src={portrait}
            alt="Jaylou in glasses and a checked shirt"
            width="1000"
            height="1190"
            loading="lazy"
         />
      </div>
      <div className="job" data-reveal>
         <h2>The day job</h2>
         <p className="lead">
            IT Support Technician at{" "}
            <a
               className="link"
               href="https://pacificdata.solutions/"
               target="_blank"
               rel="noopener noreferrer"
            >
               Pacific Data Solutions
            </a>
            , since January 2023.
         </p>
         <ul>
            {RESPONSIBILITIES.map((item) => (
               <li key={item}>{item}</li>
            ))}
         </ul>
      </div>
      <div className="tools" data-reveal>
         <h2 className="small-title">What I work with</h2>
         <dl>
            {TOOLS.map(({ area, names }) => (
               <div key={area}>
                  <dt>{area}</dt>
                  <dd>{names}</dd>
               </div>
            ))}
         </dl>
      </div>
   </section>
);

export default Experience;
