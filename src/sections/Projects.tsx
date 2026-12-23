import Clip from "../components/Clip";
import OutLink from "../components/OutLink";
import { PROJECTS, type Project } from "../data/projects";

const FEATURED_COUNT = 4;

const Panel = ({ project }: { project: Project }) => {
   const { id, title, image, alt, lead, detail, tools, role, links, steps, video, note, credit, proof } =
      project;

   return (
      <article id={id} className={`panel project project-${id}`} data-reveal>
         <div className="project-media">
            {video ? (
               <Clip poster={image} label={alt} {...video} />
            ) : (
               <img src={image} alt={alt} width="1600" height="1100" loading="lazy" />
            )}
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
            <p className="project-detail">{detail}</p>
            <p className="quiet">{tools}</p>
            {note && <p className="quiet">{note}</p>}
            {links.length > 0 && (
               <p className="links">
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
         <p>AI systems, business software and games. Some I built alone, some in teams.</p>
      </div>
      <div className="project-grid">
         {FEATURED.map((project) => (
            <Panel key={project.id} project={project} />
         ))}
         <div className="swipe project-more">
            {MORE.map((project) => (
               <Panel key={project.id} project={project} />
            ))}
         </div>
      </div>
   </section>
);

export default Projects;
