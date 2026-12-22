import type { CSSProperties } from "react";
import Tilt from "../components/Tilt";
import { PROJECTS, type Project } from "../data/projects";

const Picture = ({ images, alt, layout, size: [width, height] }: Project) =>
   images.length > 1 ? (
      <Tilt className={layout}>
         {images.map((image, index) => (
            <img
               key={image}
               src={image}
               alt={index ? "" : alt}
               width={width}
               height={height}
            />
         ))}
      </Tilt>
   ) : (
      <Tilt>
         <img
            src={images[0]}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
         />
      </Tilt>
   );

const ProjectEntry = ({ project }: { project: Project }) => {
   const { title, lead, detail, tools, layout, links } = project;

   return (
      <article className={`project project-${layout}`}>
         <h3
            className="project-title"
            data-scroll
            style={{ "--letters": title.length } as CSSProperties}
         >
            {title}
         </h3>
         <Picture {...project} />
         <div className="project-copy" data-reveal>
            <p className="lead">{lead}</p>
            <div>
               <p>{detail}</p>
               <p className="note">{tools}</p>
               {links.length > 0 && (
                  <p className="actions">
                     {links.map(({ label, href }) => (
                        <a
                           key={href}
                           className="link"
                           href={href}
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                           {label}
                        </a>
                     ))}
                  </p>
               )}
            </div>
         </div>
      </article>
   );
};

const Projects = () => (
   <section id="projects" className="paper projects">
      <div className="opening" data-reveal>
         <h2>Selected projects</h2>
         <p className="lead">
            AI systems, business software and games. Some I built alone, some
            with friends.
         </p>
      </div>
      {PROJECTS.map((project) => (
         <ProjectEntry key={project.title} project={project} />
      ))}
   </section>
);

export default Projects;
