import { Link } from "react-router-dom";
import Clip from "../components/Clip";
import OutLink from "../components/OutLink";
import Swipe from "../components/Swipe";
import { PROJECTS, type Project } from "../data/projects";

const FEATURED_COUNT = 5;

const Panel = ({ project }: { project: Project }) => {
   const { id, title, image, small, alt, lead, detail, tools, role, links, steps, video, credit, proof, hasCase, award } =
      project;

   return (
      <article id={id} className={`panel project project-${id}`} data-reveal>
         <div className="project-media">
            {video ? (
               <Clip poster={image} label={alt} {...video} />
            ) : (
               <picture>
                  {small && <source media="(max-width: 1099px)" srcSet={small} />}
                  <img src={image} alt={alt} width="1600" height="1100" loading="lazy" />
               </picture>
            )}
            {award && <p className="award">{award}</p>}
         </div>
         <div className="project-copy">
            <div className="project-name">
               <h3>{title}</h3>
               <p className="project-role">{role}</p>
            </div>
            <p className="lead">{lead}</p>
            {proof && (
               <p className="proof">
                  <strong>{proof.figure}</strong> {proof.text}
               </p>
            )}
            {detail && <p className="project-detail">{detail}</p>}
            {tools && <p className="quiet">{tools}</p>}
            {(hasCase || links.length > 0) && (
               <p className="links">
                  {hasCase && (
                     <Link className="button" to={`/work/${id}`} aria-label={`Read the ${title} case`}>
                        Read the case
                     </Link>
                  )}
                  {links.map((link) => (
                     <OutLink key={link.href} {...link} />
                  ))}
               </p>
            )}
         </div>
         {steps && (
            <ol className="steps">
               {steps.map((step) => (
                  <li key={step.title}>
                     <h4>{step.title}</h4>
                     <p>{step.text}</p>
                  </li>
               ))}
            </ol>
         )}
         {credit && <p className="credit">{credit}</p>}
      </article>
   );
};

const FEATURED = PROJECTS.slice(0, FEATURED_COUNT);
const MORE = PROJECTS.slice(FEATURED_COUNT);

const Projects = () => (
   <section id="projects" className="projects">
      <div className="section-head" data-reveal>
         <h2>Selected work</h2>
         <p>Business software, AI and games. Some I built alone, some in teams.</p>
      </div>
      <div className="project-grid">
         {FEATURED.map((project) => (
            <Panel key={project.id} project={project} />
         ))}
         <Swipe className="project-more" label="More projects">
            {MORE.map((project) => (
               <Panel key={project.id} project={project} />
            ))}
         </Swipe>
      </div>
   </section>
);

export default Projects;
