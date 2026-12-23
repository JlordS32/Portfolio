import { Link } from "react-router-dom";
import { CODING_FEST } from "../data/links";
import OutLink from "./OutLink";
import Quote from "./Quote";

const Award = () => (
   <section className="award-line">
      <div data-reveal>
         <h2>Runner-up for Best Project Idea, USYD Coding Fest 2026</h2>
         <p>
            For <Link to="/work/filterpass">FilterPass</Link>, our deepfake voice detector, at the
            University of Sydney's coding competition.
         </p>
         <OutLink {...CODING_FEST} />
      </div>
      <Quote />
   </section>
);

export default Award;
