import { useEffect } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export const useScrollMotion = () => {
   useEffect(() => {
      const moving = [...document.querySelectorAll<HTMLElement>("[data-scroll]")];
      let frame = 0;

      const update = () => {
         frame = 0;
         const height = window.innerHeight;
         for (const element of moving) {
            const { top, height: size } = element.getBoundingClientRect();
            const progress = clamp((height - top) / (height + size));
            element.style.setProperty("--p", progress.toFixed(4));
         }
      };
      const schedule = () => {
         if (!frame) frame = requestAnimationFrame(update);
      };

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

      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      return () => {
         cancelAnimationFrame(frame);
         observer.disconnect();
         window.removeEventListener("scroll", schedule);
         window.removeEventListener("resize", schedule);
      };
   }, []);
};
