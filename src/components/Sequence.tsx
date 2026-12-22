import { useEffect, useRef, type RefObject } from "react";

export type SequenceHandle = { target: number };

type SequenceProps = {
   frames: string[];
   width: number;
   height: number;
   handle: RefObject<SequenceHandle>;
   className?: string;
   isEager?: boolean;
};

const EASE = 0.12;
const SETTLED = 0.0005;

const loadOrder = (count: number) => {
   const order = new Set<number>([0]);
   for (let gap = count; gap >= 1; gap = Math.floor(gap / 2))
      for (let index = 0; index < count; index += gap) order.add(index);
   return [...order];
};

const Sequence = (props: SequenceProps) => {
   const { frames, width, height, handle, className = "", isEager } = props;
   const canvasRef = useRef<HTMLCanvasElement>(null);

   useEffect(() => {
      const canvas = canvasRef.current!;
      const context = canvas.getContext("2d")!;
      const images: HTMLImageElement[] = [];
      let current = handle.current.target;
      let shown = -1;
      let frame = 0;
      let isGone = false;

      const nearestLoaded = (wanted: number) => {
         for (let reach = 0; reach < frames.length; reach++)
            for (const index of [wanted - reach, wanted + reach])
               if (images[index]?.complete && images[index].naturalWidth) return index;
         return -1;
      };

      const draw = () => {
         frame = requestAnimationFrame(draw);
         const distance = handle.current.target - current;
         if (Math.abs(distance) > SETTLED) current += distance * EASE;
         const index = nearestLoaded(Math.round(current * (frames.length - 1)));
         if (index < 0 || index === shown) return;
         shown = index;
         context.clearRect(0, 0, width, height);
         context.drawImage(images[index], 0, 0, width, height);
      };

      const load = async () => {
         for (const index of loadOrder(frames.length)) {
            if (isGone) return;
            const image = new Image();
            image.src = frames[index];
            images[index] = image;
            await image.decode().catch(() => {});
         }
      };

      let hasStarted = false;
      const observer = new IntersectionObserver(
         ([{ isIntersecting }]) => {
            cancelAnimationFrame(frame);
            if (!isIntersecting) return;
            if (!hasStarted) {
               hasStarted = true;
               void load();
            }
            frame = requestAnimationFrame(draw);
         },
         { rootMargin: isEager ? "0px" : "80% 0px" },
      );
      observer.observe(canvas);

      return () => {
         isGone = true;
         observer.disconnect();
         cancelAnimationFrame(frame);
      };
   }, [frames, width, height, handle, isEager]);

   return (
      <canvas
         ref={canvasRef}
         width={width}
         height={height}
         className={className}
         aria-hidden="true"
      />
   );
};

export default Sequence;
