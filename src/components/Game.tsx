import { useEffect, useRef, type PointerEvent, type RefObject } from "react";
import type { Direction } from "../voxels/snake";
import type { GameState, VoxelStage } from "../voxels/stage";

type GameProps = {
   stageRef: RefObject<VoxelStage | null>;
   game: GameState;
   best: number;
   onClose: () => void;
   onRestart: () => void;
};

const KEYS: Record<string, Direction> = {
   ArrowUp: "up",
   ArrowDown: "down",
   ArrowLeft: "left",
   ArrowRight: "right",
   w: "up",
   s: "down",
   a: "left",
   d: "right",
   "2": "up",
   "8": "down",
   "4": "left",
   "6": "right",
};

const SWIPE_DISTANCE = 22;

const Game = ({ stageRef, game, best, onClose, onRestart }: GameProps) => {
   const start = useRef({ x: 0, y: 0 });
   const panelRef = useRef<HTMLDivElement>(null);
   const { isOver } = game;

   useEffect(() => {
      panelRef.current?.focus();
      document.body.style.overflow = "hidden";
      return () => {
         document.body.style.overflow = "";
      };
   }, []);

   useEffect(() => {
      const press = (event: KeyboardEvent) => {
         if (event.key === "Escape") return onClose();
         if (isOver && event.key === "Enter" && event.target === panelRef.current)
            return onRestart();
         const direction = KEYS[event.key];
         if (!direction) return;
         event.preventDefault();
         stageRef.current?.turn(direction);
      };
      window.addEventListener("keydown", press);
      return () => window.removeEventListener("keydown", press);
   }, [isOver, onClose, onRestart, stageRef]);

   const beginSwipe = ({ clientX, clientY }: PointerEvent) => {
      start.current = { x: clientX, y: clientY };
   };

   const swipe = ({ clientX, clientY, buttons }: PointerEvent) => {
      if (!buttons) return;
      const x = clientX - start.current.x;
      const y = clientY - start.current.y;
      if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE_DISTANCE) return;
      const isSideways = Math.abs(x) > Math.abs(y);
      const direction = isSideways
         ? x > 0 ? "right" : "left"
         : y > 0 ? "down" : "up";
      stageRef.current?.turn(direction);
      start.current = { x: clientX, y: clientY };
   };

   return (
      <div
         ref={panelRef}
         className="game"
         role="dialog"
         aria-modal="true"
         aria-label="Snake"
         tabIndex={-1}
         onPointerDown={beginSwipe}
         onPointerMove={swipe}
      >
         <div className="game-bar">
            <p className="game-score" aria-live="polite">
               {isOver ? `Game over at ${game.score}` : game.score}
            </p>
            <p>Best {best}</p>
            <button type="button" className="text-button" onClick={onClose}>
               Close
            </button>
         </div>
         <div className="game-foot">
            {isOver ? (
               <button type="button" className="button" onClick={onRestart} autoFocus>
                  Play again
               </button>
            ) : (
               <p>
                  <span className="for-mouse">Steer with the arrow keys.</span>
                  <span className="for-touch">Swipe to steer.</span> Don't hit my
                  name.
               </p>
            )}
         </div>
      </div>
   );
};

export default Game;
