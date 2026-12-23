import { Children, useRef, useState, type ReactNode } from "react";

type SwipeProps = { className: string; label: string; children: ReactNode };

const Swipe = ({ className, label, children }: SwipeProps) => {
   const rowRef = useRef<HTMLDivElement>(null);
   const [active, setActive] = useState(0);
   const count = Children.count(children);

   const follow = () => {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current!;
      const travel = scrollWidth - clientWidth;
      setActive(travel > 0 ? Math.round((scrollLeft / travel) * (count - 1)) : 0);
   };

   const goTo = (index: number) =>
      rowRef.current!.children[index].scrollIntoView({
         behavior: "smooth",
         block: "nearest",
         inline: "start",
      });

   return (
      <>
         <div ref={rowRef} className={`swipe ${className}`} onScroll={follow}>
            {children}
         </div>
         <div className="swipe-marks" role="group" aria-label={label}>
            <span>
               {active + 1} of {count}
            </span>
            <button
               type="button"
               aria-label="Previous"
               disabled={active === 0}
               onClick={() => goTo(active - 1)}
            >
               <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M7.5 2 3.5 6l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
               </svg>
            </button>
            <button
               type="button"
               aria-label="Next"
               disabled={active === count - 1}
               onClick={() => goTo(active + 1)}
            >
               <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="m4.5 2 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
               </svg>
            </button>
         </div>
      </>
   );
};

export default Swipe;
