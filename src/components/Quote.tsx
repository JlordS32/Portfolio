import { TEAMMATE } from "../data/quotes";
import OutLink from "./OutLink";

const Quote = () => (
   <figure className="quote" data-reveal>
      <blockquote cite={TEAMMATE.href}>
         <p>{TEAMMATE.text}</p>
      </blockquote>
      <figcaption>
         <strong>{TEAMMATE.name}</strong>
         <span>{TEAMMATE.context}</span>
         <OutLink label="Read the post" href={TEAMMATE.href} />
      </figcaption>
   </figure>
);

export default Quote;
