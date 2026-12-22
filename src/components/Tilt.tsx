import type { PointerEvent, ReactNode } from "react";

type TiltProps = { children: ReactNode; className?: string };

const Tilt = ({ children, className = "" }: TiltProps) => {
   const lean = ({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLDivElement>) => {
      if (pointerType !== "mouse") return;
      const { left, top, width, height } = currentTarget.getBoundingClientRect();
      currentTarget.style.setProperty("--mx", `${(clientX - left) / width - 0.5}`);
      currentTarget.style.setProperty("--my", `${(clientY - top) / height - 0.5}`);
   };

   const settle = ({ currentTarget }: PointerEvent<HTMLDivElement>) => {
      currentTarget.style.setProperty("--mx", "0");
      currentTarget.style.setProperty("--my", "0");
   };

   return (
      <div
         className={`tilt ${className}`}
         data-scroll
         onPointerMove={lean}
         onPointerLeave={settle}
      >
         <div className="tilt-plane">{children}</div>
      </div>
   );
};

export default Tilt;
