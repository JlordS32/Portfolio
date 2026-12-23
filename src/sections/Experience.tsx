import { Link } from "react-router-dom";
import portrait from "../assets/img/jaylou.webp";
import { TOOLS } from "../data/skills";
import { EDUCATION, RESPONSIBILITIES } from "../data/story";
import { useIsNarrow } from "../hooks/useMotion";

const Experience = () => {
   const isNarrow = useIsNarrow();

   return (
      <section id="work" className="experience">
         <div className="portrait" data-reveal>
            <img
               src={portrait}
               alt="Jaylou in black glasses and a black T-shirt"
               width="980"
               height="1225"
               loading="lazy"
            />
         </div>
         <div className="job" data-reveal>
            <h2>Experience</h2>
            <p className="lead">
               <strong>IT Support Level 2 and Software Development</strong>
               <span>January 2023 to September 2026, alongside my studies</span>
            </p>
            <p>
               <a
                  className="link"
                  href="https://pacificdata.solutions/"
                  target="_blank"
                  rel="noopener noreferrer"
               >
                  Pacific Data Solutions
               </a>
            </p>
            <div className="job-figures">
               <p>
                  <strong>2 hotels</strong> run the guest{" "}
                  <Link to="/work/hotel-wifi">Wi-Fi app</Link> I led the build of.
               </p>
               <p>
                  <strong>30+</strong> client environments supported, from hardware and servers to
                  networks.
               </p>
            </div>
            <ul>
               {RESPONSIBILITIES.map((item) => (
                  <li key={item}>{item}</li>
               ))}
            </ul>
         </div>
         <div className="education" data-reveal>
            <h2 className="small-title">Education and awards</h2>
            <ul>
               {EDUCATION.map(({ title, place }) => (
                  <li key={title}>
                     {title}
                     <span>{place}</span>
                  </li>
               ))}
            </ul>
         </div>
         <details className="tools" open={!isNarrow} data-reveal>
            <summary tabIndex={isNarrow ? 0 : -1}>
               <h2 className="small-title">What I work with</h2>
            </summary>
            <dl>
               {TOOLS.map(({ area, names }) => (
                  <div key={area}>
                     <dt>{area}</dt>
                     <dd>{names}</dd>
                  </div>
               ))}
            </dl>
         </details>
      </section>
   );
};

export default Experience;
