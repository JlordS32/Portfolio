import { TEAMMATE } from "../data/quotes";
import OutLink from "./OutLink";

const Quote = () => (
   <figure className="panel quote" data-reveal>
      <blockquote>
         <p>“{TEAMMATE.text}”</p>
      </blockquote>
      <figcaption>
         <OutLink label={TEAMMATE.name} href={TEAMMATE.href} />
         <span>{TEAMMATE.role}</span>
      </figcaption>
   </figure>
);

export default Quote;
