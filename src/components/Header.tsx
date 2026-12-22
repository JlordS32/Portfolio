import { useEffect, useState } from "react";
import { RESUME, SECTIONS } from "../data/links";

const Header = () => {
   const [isOpen, setIsOpen] = useState(false);
   const [isAway, setIsAway] = useState(false);
   const [isAtTop, setIsAtTop] = useState(true);
   const close = () => setIsOpen(false);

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
            <a key={href} href={`/${href}`} onClick={close}>
               {label}
            </a>
         ))}
         <a href={RESUME} target="_blank" rel="noopener noreferrer" onClick={close}>
            Resume
         </a>
      </>
   );

   const state = [
      isAway && !isOpen ? "is-away" : "",
      isAtTop || isOpen ? "" : "is-solid",
   ].join(" ");

   return (
      <>
         <header className={`header ${state}`}>
            <a href="/" className="wordmark">
               Jaylou Rasonabe
            </a>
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
