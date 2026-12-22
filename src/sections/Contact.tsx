import { useState } from "react";
import { EMAIL, PHONE, PROFILES } from "../data/links";

const Contact = () => {
   const [hasCopied, setHasCopied] = useState(false);

   const copyEmail = async () => {
      try {
         await navigator.clipboard.writeText(EMAIL);
         setHasCopied(true);
         setTimeout(() => setHasCopied(false), 2000);
      } catch {
         window.location.href = `mailto:${EMAIL}`;
      }
   };

   return (
      <section id="contact" className="contact" data-shape>
         <div className="contact-copy" data-reveal>
            <h2>Let's build something.</h2>
            <p>
               Reach out if you're looking for a developer, have a question, or just
               want to talk about how far we've come since the brick phone days.
            </p>
            <p className="email">
               <a className="link" href={`mailto:${EMAIL}`}>
                  {EMAIL}
               </a>
            </p>
            <div className="actions">
               <button type="button" className="button" onClick={copyEmail}>
                  <span aria-live="polite">{hasCopied ? "Copied" : "Copy email"}</span>
               </button>
               <a className="link" href={`tel:${PHONE}`}>
                  {PHONE}
               </a>
            </div>
         </div>
         <footer className="footer">
            <p>© {new Date().getFullYear()} Jaylou Rasonabe</p>
            <p className="actions">
               {PROFILES.map(({ label, href }) => (
                  <a key={href} className="link" href={href} target="_blank" rel="noopener noreferrer">
                     {label}
                  </a>
               ))}
            </p>
         </footer>
      </section>
   );
};

export default Contact;
