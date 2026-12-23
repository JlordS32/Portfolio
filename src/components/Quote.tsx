import portrait from "../assets/img/ardashes.webp";
import { TEAMMATE } from "../data/quotes";
import OutLink from "./OutLink";

const Quote = ({ isShort = false }: { isShort?: boolean }) => (
   <figure className="panel quote" data-reveal>
      <blockquote>
         <p>“{isShort ? TEAMMATE.short : TEAMMATE.text}”</p>
      </blockquote>
      <figcaption>
         <img src={portrait} alt="Ardashes Manougian" width={227} height={227} loading="lazy" />
         <div>
            <OutLink label={TEAMMATE.name} href={TEAMMATE.href} />
            <span>{TEAMMATE.role}</span>
         </div>
      </figcaption>
   </figure>
);

export default Quote;
