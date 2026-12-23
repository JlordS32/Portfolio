import { useState } from "react";
import OutLink from "../components/OutLink";
import { SKILLS } from "../data/skills";

const SkillLink = ({ label, href }: { label: string; href: string }) =>
   href.startsWith("#") ? <a href={href}>{label}</a> : <OutLink label={label} href={href} />;

const Services = () => {
   const [active, setActive] = useState(0);

   return (
      <section className="services">
         <h2 data-reveal>What I can build for you</h2>
         <div className="services-grid">
            <ul className="skills" data-reveal>
               {SKILLS.map(({ title, text, projects }, index) => (
                  <li
                     key={title}
                     className={index === active ? "is-active" : ""}
                     onPointerEnter={() => setActive(index)}
                     onFocus={() => setActive(index)}
                  >
                     <h3>{title}</h3>
                     <div>
                        <p>{text}</p>
                        <p className="skill-projects">
                           {projects.map(({ label, href }) => (
                              <SkillLink key={label} label={label} href={href} />
                           ))}
                        </p>
                     </div>
                  </li>
               ))}
            </ul>
            <div className="panel skill-preview" aria-hidden="true">
               <div>
                  {SKILLS.map(({ title, image, isWhole }, index) => (
                     <img
                        key={title}
                        src={image}
                        alt=""
                        loading="lazy"
                        className={`${index === active ? "is-active" : ""} ${isWhole ? "is-whole" : ""}`}
                     />
                  ))}
               </div>
               <p>{SKILLS[active].shows}</p>
            </div>
         </div>
      </section>
   );
};

export default Services;
