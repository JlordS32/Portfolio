import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const nameFor = (key: string) => `scroll-${key}`;

export const useScrollMemory = () => {
   const { pathname, hash, key } = useLocation();
   const isReturning = useNavigationType() === "POP";

   useLayoutEffect(() => {
      history.scrollRestoration = "manual";
      const saved = isReturning && sessionStorage.getItem(nameFor(key));
      const target = hash && document.getElementById(hash.slice(1));
      if (saved) window.scrollTo({ top: Number(saved), behavior: "instant" });
      else if (target) target.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [pathname]);

   useLayoutEffect(() => {
      const remember = () => sessionStorage.setItem(nameFor(key), String(window.scrollY));
      window.addEventListener("scrollend", remember);
      return () => window.removeEventListener("scrollend", remember);
   }, [key]);
};
