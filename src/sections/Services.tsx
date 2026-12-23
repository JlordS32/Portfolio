import { PROCESS, SKILLS } from "../data/skills";

const Services = () => (
   <section className="services">
      <div className="section-head" data-reveal>
         <h2>What I can build for you</h2>
         <p>One person from the first sketch to the finished thing.</p>
      </div>
      <ul className="skills" data-reveal>
         {SKILLS.map(({ title, text, projects }) => (
            <li key={title}>
               <h3>{title}</h3>
               <p>{text}</p>
               <p className="skill-projects">
                  {projects.map(({ label, href }) => (
                     <a key={label} href={href}>
                        {label}
                     </a>
                  ))}
               </p>
            </li>
         ))}
      </ul>
      <div className="panel process" data-reveal>
         <h3>How a freelance project goes</h3>
         <ol>
            {PROCESS.map(({ title, text }) => (
               <li key={title}>
                  <h4>{title}</h4>
                  <p>{text}</p>
               </li>
            ))}
         </ol>
      </div>
   </section>
);

export default Services;
