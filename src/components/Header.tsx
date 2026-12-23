import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RESUME, SECTIONS } from "../data/links";

const Header = () => {
   const [isOpen, setIsOpen] = useState(false);
   const [isAway, setIsAway] = useState(false);
   const [isAtTop, setIsAtTop] = useState(true);
   const close = () => setIsOpen(false);
   const visit = (href: string) => {
      close();
      document.querySelector(href)?.scrollIntoView();
   };

   useEffect(() => {
      let last = window.scrollY;
      const follow = () => {
         const { scrollY } = window;
         setIsAtTop(scrollY < 60);
         if (Math.abs(scrollY - last) < 8) return;
         setIsAway(scrollY > last && scrollY > 120);
         last = scrollY;
      };
      window.addEventListener("scroll", follow, { passive: true });
      return () => window.removeEventListener("scroll", follow);
   }, []);

   useEffect(() => {
      if (!isOpen) return;
      const press = ({ key }: KeyboardEvent) => key === "Escape" && close();
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", press);
      return () => {
         document.body.style.overflow = "";
         window.removeEventListener("keydown", press);
      };
   }, [isOpen]);

   const links = (
      <>
         {SECTIONS.map(({ label, href }) => (
            <Link key={href} to={`/${href}`} onClick={() => visit(href)}>
               {label}
            </Link>
         ))}
         <a href={RESUME} target="_blank" rel="noopener noreferrer" onClick={close}>
            Resume
         </a>
         <Link className="header-contact" to="/#contact" onClick={() => visit("#contact")}>
            Contact
         </Link>
      </>
   );

   const state = [
      isAway && !isOpen ? "is-away" : "",
      isAtTop || isOpen ? "" : "is-solid",
   ].join(" ");

   return (
      <>
         <a className="skip" href="#content">
            Skip to content
         </a>
         <header className={`header ${state}`}>
            <Link to="/" className="wordmark" onClick={() => visit("#top")}>
               Jaylou Rasonabe
            </Link>
            <nav className="header-links" aria-label="Main">
               {links}
            </nav>
            <button
               type="button"
               className="menu-button"
               aria-expanded={isOpen}
               aria-controls="menu"
               onClick={() => setIsOpen(!isOpen)}
            >
               {isOpen ? "Close" : "Menu"}
            </button>
         </header>
         <nav
            id="menu"
            className={`menu ${isOpen ? "is-open" : ""}`}
            aria-label="Menu"
            inert={!isOpen}
         >
            {links}
         </nav>
      </>
   );
};

export default Header;
