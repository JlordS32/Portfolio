import { Link } from "react-router-dom";
import { CODING_FEST } from "../data/links";
import OutLink from "./OutLink";

const Award = () => (
   <section className="award-line" data-reveal>
      <h2>Runner-up for Best Project Idea, USYD Coding Fest 2026</h2>
      <div>
         <p>
            For <Link to="/work/filterpass">FilterPass</Link>, our deepfake voice detector, at the
            University of Sydney's coding competition.
         </p>
         <OutLink {...CODING_FEST} />
      </div>
   </section>
);

export default Award;
