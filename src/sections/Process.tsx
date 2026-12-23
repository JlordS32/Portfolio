import { EMAIL_LINK } from "../data/links";
import { PROCESS } from "../data/skills";

const Process = () => (
   <section className="process" data-reveal>
      <div>
         <h2>How a freelance project goes</h2>
         <a className="button" href={EMAIL_LINK}>
            Email me
         </a>
      </div>
      <ol>
         {PROCESS.map(({ title, text }) => (
            <li key={title}>
               <h3>{title}</h3>
               <p>{text}</p>
            </li>
         ))}
      </ol>
   </section>
);

export default Process;
