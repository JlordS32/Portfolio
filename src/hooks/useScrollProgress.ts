import { useEffect, type RefObject } from "react";

type Mode = "pinned" | "passing" | "leaving";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const measure = (element: HTMLElement, mode: Mode) => {
   const { top, height } = element.getBoundingClientRect();
   const view = window.innerHeight;
   if (mode === "leaving") return clamp(-top / Math.max(1, height));
   return mode === "pinned"
      ? clamp(-top / Math.max(1, height - view))
      : clamp((view - top) / (view + height));
};

export const useScrollProgress = (
   ref: RefObject<HTMLElement | null>,
   mode: Mode,
   onChange: (progress: number) => void,
) => {
   useEffect(() => {
      const element = ref.current;
      if (!element) return;
      let frame = 0;
      const update = () => {
         frame = 0;
         onChange(measure(element, mode));
      };
      const schedule = () => {
         if (!frame) frame = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      return () => {
         cancelAnimationFrame(frame);
         window.removeEventListener("scroll", schedule);
         window.removeEventListener("resize", schedule);
      };
   }, [ref, mode, onChange]);
};
