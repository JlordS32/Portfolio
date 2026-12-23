import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "./components/Header";
import OutLink from "./components/OutLink";
import Quote from "./components/Quote";
import { CASES, type Shot } from "./data/cases";
import { EMAIL_LINK } from "./data/links";
import { useReveal } from "./hooks/useReveal";
import NotFound from "./NotFound";

const Picture = ({ shot, isLate }: { shot: Shot; isLate?: boolean }) => (
   <>
      <picture>
         {shot.small && <source media="(max-width: 560px)" srcSet={shot.small} />}
         <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading={isLate ? "lazy" : undefined}
         />
      </picture>
      <figcaption>{shot.caption}</figcaption>
   </>
);

const HOME_TITLE = document.title;

const CaseStudy = () => {
   const { id } = useParams();
   const index = CASES.findIndex((item) => item.id === id);
   const study = CASES[index];
   useReveal(id);

   useEffect(() => {
      if (!study) return;
      document.title = `${study.title} | Jaylou Rasonabe`;
      return () => {
         document.title = HOME_TITLE;
      };
   }, [study]);

   if (!study) return <NotFound />;

   const { title, summary, facts, shots, flow, parts, links, hasQuote } = study;
   const [cover, ...others] = shots;
   const isTall = cover.height > cover.width;
   const next = CASES[(index + 1) % CASES.length];

   const steps = flow && (
      <section className="case-flow" data-reveal>
         <h2>How it works</h2>
         <ol>
            {flow.map((step) => (
               <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
               </li>
            ))}
         </ol>
      </section>
   );

   return (
      <>
         <Header />
         <main id="content" className="case">
            <header className="case-head">
               <Link className="link case-back" to="/#projects">
                  All work
               </Link>
               <div className="case-title">
                  <h1>{title}</h1>
                  <p className="case-summary">{summary}</p>
               </div>
               <dl className="case-facts">
                  {facts.map(({ label, value }) => (
                     <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                     </div>
                  ))}
               </dl>
            </header>
            <div className={isTall ? "case-shots is-tall" : "case-shots"}>
               <figure>
                  <Picture shot={cover} />
               </figure>
               {isTall && steps}
            </div>
            {!isTall && steps}
            {others.length > 0 && (
               <div className="case-shots" data-reveal>
                  {others.map((shot) => (
                     <figure key={shot.src}>
                        <Picture shot={shot} isLate />
                     </figure>
                  ))}
               </div>
            )}
            <section className="case-parts">
               {parts.map((part) => (
                  <div key={part.title} className={part.isKey ? "is-key" : ""} data-reveal>
                     <h2>{part.title}</h2>
                     <p>{part.text}</p>
                  </div>
               ))}
            </section>
            {hasQuote && <Quote />}
            <footer className="case-end">
               <div className="panel case-ask">
                  <h2>Need something like this?</h2>
                  <p className="links">
                     <a className="button" href={EMAIL_LINK}>
                        Email me
                     </a>
                     {links.map((link) => (
                        <OutLink key={link.href} {...link} />
                     ))}
                  </p>
               </div>
               <Link className="panel case-next" to={`/work/${next.id}`}>
                  <span>Next project</span>
                  <strong>{next.title}</strong>
               </Link>
            </footer>
         </main>
      </>
   );
};

export default CaseStudy;
