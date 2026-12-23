import { useRef, useState } from "react";
import OutLink from "../components/OutLink";
import SnakeGame from "../components/SnakeGame";
import { AVAILABILITY } from "../data/availability";
import { EMAIL, LINKEDIN, PHONE, PROFILES, RESUME } from "../data/links";

const Contact = () => {
   const [copyLabel, setCopyLabel] = useState("Copy email");
   const emailRef = useRef<HTMLAnchorElement>(null);

   const copyEmail = async () => {
      try {
         await navigator.clipboard.writeText(EMAIL);
         setCopyLabel("Copied");
         setTimeout(() => setCopyLabel("Copy email"), 2000);
      } catch {
         getSelection()?.selectAllChildren(emailRef.current!);
         setCopyLabel("Selected, now copy it");
      }
   };

   return (
      <section id="contact" className="contact">
         <div className="contact-grid">
            <div className="panel contact-panel" data-reveal>
               <h2>Let's build something</h2>
               <div>
                  <p>
                     Tell me what you want built and when you need it. I work in Sydney or
                     remotely. {AVAILABILITY}
                  </p>
                  <p className="email">
                     <a ref={emailRef} href={`mailto:${EMAIL}`}>
                        {EMAIL}
                     </a>
                  </p>
                  <div className="links">
                     <button type="button" className="button" onClick={copyEmail}>
                        <span aria-live="polite">
                           {copyLabel}
                        </span>
                     </button>
                     <a className="link" href={`tel:${PHONE.replaceAll(" ", "")}`}>
                        {PHONE}
                     </a>
                     <OutLink label="Resume" href={RESUME} />
                     <OutLink {...LINKEDIN} />
                  </div>
               </div>
            </div>
            <div className="panel snake-panel" data-reveal>
               <SnakeGame />
            </div>
         </div>
         <footer className="footer">
            <div className="footer-row">
               <p>© {new Date().getFullYear()} Jaylou Rasonabe</p>
               <p className="links">
                  {PROFILES.map((profile) => (
                     <OutLink key={profile.href} {...profile} />
                  ))}
               </p>
            </div>
            <p className="footer-name" aria-hidden="true">
               Jaylou
            </p>
         </footer>
      </section>
   );
};

export default Contact;
