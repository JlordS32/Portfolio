import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Snake, type Direction } from "../game/snake";

const COLUMNS = 24;
const ROWS = 16;
const CELL = 20;
const TICK = 115;
const SWIPE_DISTANCE = 20;
const BEST_KEY = "snakeBest";

const KEYS: Record<string, Direction> = {
   ArrowUp: "up",
   ArrowDown: "down",
   ArrowLeft: "left",
   ArrowRight: "right",
   w: "up",
   s: "down",
   a: "left",
   d: "right",
};

type Phase = "ready" | "playing" | "over";

const readBest = () => {
   try {
      return Number(localStorage.getItem(BEST_KEY)) || 0;
   } catch {
      return 0;
   }
};

const saveBest = (best: number) => {
   try {
      localStorage.setItem(BEST_KEY, String(best));
   } catch {
      return;
   }
};

const paint = (canvas: HTMLCanvasElement, snake: Snake, hasFood = true) => {
   const context = canvas.getContext("2d")!;
   context.clearRect(0, 0, canvas.width, canvas.height);
   context.fillStyle = "#aeb8b2";
   for (let x = 0; x < COLUMNS; x++)
      for (let y = 0; y < ROWS; y++)
         context.fillRect(x * CELL + CELL / 2 - 1, y * CELL + CELL / 2 - 1, 2, 2);
   context.fillStyle = "#d8301a";
   if (hasFood)
      context.fillRect(snake.food[0] * CELL + 4, snake.food[1] * CELL + 4, CELL - 8, CELL - 8);
   context.fillStyle = "#0b0f10";
   snake.body.forEach(([x, y]) =>
      context.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2),
   );
};

const SnakeGame = () => {
   const canvasRef = useRef<HTMLCanvasElement>(null);
   const boardRef = useRef<HTMLDivElement>(null);
   const snakeRef = useRef(new Snake(COLUMNS, ROWS));
   const swipeRef = useRef({ x: 0, y: 0 });
   const [phase, setPhase] = useState<Phase>("ready");
   const [score, setScore] = useState(0);
   const [best, setBest] = useState(readBest);

   useEffect(() => paint(canvasRef.current!, snakeRef.current, false), []);

   useEffect(() => {
      if (phase !== "playing") return;
      const timer = setInterval(() => {
         const snake = snakeRef.current;
         snake.step();
         paint(canvasRef.current!, snake);
         setScore(snake.score);
         if (!snake.isDead) return;
         setPhase("over");
         setBest((current) => {
            const next = Math.max(current, snake.score);
            saveBest(next);
            return next;
         });
      }, TICK);
      const press = (event: KeyboardEvent) => {
         const direction = KEYS[event.key];
         if (event.key === "Escape") setPhase("over");
         if (!direction) return;
         event.preventDefault();
         snakeRef.current.turn(direction);
      };
      window.addEventListener("keydown", press);
      return () => {
         clearInterval(timer);
         window.removeEventListener("keydown", press);
      };
   }, [phase]);

   const start = useCallback(() => {
      snakeRef.current.reset();
      setScore(0);
      setPhase("playing");
      boardRef.current?.focus();
   }, []);

   const beginSwipe = ({ clientX, clientY }: PointerEvent) => {
      swipeRef.current = { x: clientX, y: clientY };
   };

   const swipe = ({ clientX, clientY, buttons }: PointerEvent) => {
      if (!buttons || phase !== "playing") return;
      const x = clientX - swipeRef.current.x;
      const y = clientY - swipeRef.current.y;
      if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE_DISTANCE) return;
      const isSideways = Math.abs(x) > Math.abs(y);
      const sideways: Direction = x > 0 ? "right" : "left";
      const upright: Direction = y > 0 ? "down" : "up";
      snakeRef.current.turn(isSideways ? sideways : upright);
      swipeRef.current = { x: clientX, y: clientY };
   };

   return (
      <div className="snake">
         <div className="snake-bar">
            <h3>Snake</h3>
            <p aria-live="polite">
               {phase === "over" ? `Game over at ${score}` : `Score ${score}`}
            </p>
            <p>Best {best}</p>
         </div>
         <div
            ref={boardRef}
            className={`snake-board is-${phase}`}
            tabIndex={-1}
            onPointerDown={beginSwipe}
            onPointerMove={swipe}
         >
            <canvas
               ref={canvasRef}
               width={COLUMNS * CELL}
               height={ROWS * CELL}
               role="img"
               aria-label="Snake board"
            />
            {phase !== "playing" && (
               <button type="button" className="button" onClick={start}>
                  {phase === "over" ? "Play again" : "Play Snake"}
               </button>
            )}
         </div>
         <p className="quiet">
            <span className="for-mouse">Steer with the arrow keys.</span>
            <span className="for-touch">Swipe to steer.</span>
         </p>
      </div>
   );
};

export default SnakeGame;
