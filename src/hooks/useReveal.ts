import { useEffect } from "react";

export const useReveal = (page = "") => {
   useEffect(() => {
      const observer = new IntersectionObserver(
         (entries) =>
            entries.forEach(({ target, isIntersecting }) => {
               if (!isIntersecting) return;
               target.classList.add("is-in");
               observer.unobserve(target);
            }),
         { rootMargin: "0px 0px -8% 0px" },
      );
      document
         .querySelectorAll("[data-reveal]")
         .forEach((element) => observer.observe(element));
      return () => observer.disconnect();
   }, [page]);
};
