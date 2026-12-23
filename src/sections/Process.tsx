import { PROCESS } from "../data/skills";

const Process = () => (
   <section className="process" data-reveal>
      <h2>How a freelance project goes</h2>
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
