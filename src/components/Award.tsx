import { Link } from "react-router-dom";
import { CODING_FEST } from "../data/links";
import OutLink from "./OutLink";
import Quote from "./Quote";

const Award = () => (
   <section className="award-line">
      <div data-reveal>
         <h2>Runner-up, USYD Coding Fest 2026</h2>
         <p>
            Best Project Idea, for <Link to="/work/filterpass">FilterPass</Link>.
         </p>
         <OutLink {...CODING_FEST} />
      </div>
      <Quote isShort />
   </section>
);

export default Award;
