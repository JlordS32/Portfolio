import { useEffect, useRef, type RefObject } from "react";
import type { GameState, VoxelStage } from "../voxels/stage";

type VoxelCanvasProps = {
   stageRef: RefObject<VoxelStage | null>;
   onGameChange: (state: GameState) => void;
   onReady: () => void;
};

const MORPH_START = 0.9;
const MORPH_END = 0.25;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const readProgress = (anchors: HTMLElement[]) => {
   const height = window.innerHeight;
   return anchors.slice(1).reduce((progress, anchor) => {
      const { top, height: size } = anchor.getBoundingClientRect();
      const distance = (top + size / 2 - height / 2) / height;
      return progress + clamp((MORPH_START - distance) / (MORPH_START - MORPH_END));
   }, 0);
};

const isOnScreen = (element: HTMLElement) => {
   const { top, bottom } = element.getBoundingClientRect();
   return bottom > 0 && top < window.innerHeight;
};

const VoxelCanvas = ({ stageRef, onGameChange, onReady }: VoxelCanvasProps) => {
   const canvasRef = useRef<HTMLCanvasElement>(null);

   useEffect(() => {
      const canvas = canvasRef.current!;
      const anchors = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
      const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let isGone = false;
      let removeListeners = () => {};

      import("../voxels/stage")
         .then(({ VoxelStage }) => {
            if (isGone) return;
            const stage = new VoxelStage(canvas, isStill);
            stage.onGameChange = onGameChange;
            stageRef.current = stage;

            const follow = () => {
               stage.setProgress(readProgress(anchors));
               stage.setActive(anchors.some(isOnScreen));
            };
            const point = (event: PointerEvent) => {
               if (event.pointerType === "mouse")
                  stage.point(event.clientX, event.clientY);
            };
            const resize = () => {
               stage.resize();
               follow();
            };

            follow();
            window.addEventListener("scroll", follow, { passive: true });
            window.addEventListener("pointermove", point, { passive: true });
            window.addEventListener("resize", resize);
            removeListeners = () => {
               window.removeEventListener("scroll", follow);
               window.removeEventListener("pointermove", point);
               window.removeEventListener("resize", resize);
               stage.dispose();
               stageRef.current = null;
            };
            onReady();
         })
         .catch(() => document.documentElement.classList.add("no-stage"));

      return () => {
         isGone = true;
         removeListeners();
      };
   }, [stageRef, onGameChange, onReady]);

   return <canvas ref={canvasRef} className="stage" aria-hidden="true" />;
};

export default VoxelCanvas;
