import { useSyncExternalStore } from "react";

const subscribeTo = (query: string) => (notify: () => void) => {
   const media = matchMedia(query);
   media.addEventListener("change", notify);
   return () => media.removeEventListener("change", notify);
};

const useMedia = (query: string) =>
   useSyncExternalStore(subscribeTo(query), () => matchMedia(query).matches);

export const useIsStill = () => useMedia("(prefers-reduced-motion: reduce)");
export const useIsNarrow = () => useMedia("(max-width: 800px)");
