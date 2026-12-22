import { CanvasPainter } from "./canvasPainter";
import { GlPainter } from "./glPainter";
import { VIEW_HEIGHT, type Cube, type Painter } from "./painter";
import { CELL, createShapes, nameLines, type Shape } from "./shapes";
import { Snake, type Direction } from "./snake";
import { textCells } from "./glyphs";

type Layout = {
   x: number;
   y: number;
   width: number;
   height: number;
   tilt: number;
   turn: number;
};

export type GameState = { score: number; isOver: boolean };

const AUTO_TICK = 0.09;
const PLAY_TICK = 0.115;
const NARROW_ASPECT = 0.85;
const FAR_AWAY = 999;
const SNAKE_CUBE = CELL * 0.88;

const WIDE_LAYOUTS: Layout[] = [
   { x: 0, y: 0.13, width: 0.8, height: 0.44, tilt: -0.2, turn: 0 },
   { x: 0.23, y: 0, width: 0.4, height: 0.76, tilt: 0.06, turn: -0.38 },
   { x: 0.23, y: -0.02, width: 0.42, height: 0.72, tilt: 0.32, turn: -0.45 },
   { x: 0.23, y: 0, width: 0.42, height: 0.6, tilt: -0.1, turn: -0.42 },
   { x: 0.23, y: 0, width: 0.44, height: 0.72, tilt: 0.2, turn: 0.4 },
   { x: 0.25, y: 0.04, width: 0.34, height: 0.52, tilt: -0.12, turn: -0.4 },
];

const NARROW_LAYOUTS: Layout[] = [
   { x: 0, y: 0.17, width: 0.82, height: 0.4, tilt: -0.2, turn: 0 },
   { x: 0, y: 0.2, width: 0.7, height: 0.42, tilt: 0.06, turn: -0.36 },
   { x: 0, y: 0.2, width: 0.82, height: 0.42, tilt: 0.32, turn: -0.4 },
   { x: 0, y: 0.2, width: 0.82, height: 0.4, tilt: -0.1, turn: -0.3 },
   { x: 0, y: 0.2, width: 0.86, height: 0.42, tilt: 0.2, turn: 0.4 },
   { x: 0, y: 0.24, width: 0.6, height: 0.28, tilt: -0.12, turn: -0.35 },
];

const mix = (from: number, to: number, t: number) => from + (to - from) * t;

const damp = (from: number, to: number, speed: number, delta: number) =>
   mix(from, to, 1 - Math.exp(-speed * delta));

const packShape = ({ voxels }: Shape, count: number) => {
   const packed = new Float32Array(count * 4);
   for (let index = 0; index < count; index++) {
      const isSpare = index >= voxels.length;
      const voxel = voxels[index % voxels.length];
      packed.set(
         isSpare ? [voxel[0], voxel[1], voxel[2], 0] : voxel,
         index * 4,
      );
   }
   return packed;
};

const shuffled = (shape: Shape): Shape => {
   const voxels = [...shape.voxels];
   for (let index = voxels.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [voxels[index], voxels[other]] = [voxels[other], voxels[index]];
   }
   return { ...shape, voxels };
};

const createPainter = (canvas: HTMLCanvasElement): Painter => {
   const hasWebGl = Boolean(
      document.createElement("canvas").getContext("webgl2"),
   );
   return hasWebGl ? new GlPainter(canvas) : new CanvasPainter(canvas);
};

export class VoxelStage {
   onGameChange: (state: GameState) => void = () => {};

   private readonly painter: Painter;
   private readonly isStill: boolean;
   private shapes: Shape[] = [];
   private isNarrow?: boolean;
   private aspect = 1;
   private time = 0;
   private intro = 0;
   private progress = 0;
   private targetProgress = 0;
   private pointer = { x: 0, y: 0 };
   private pointerTarget = { x: 0, y: 0 };
   private hasPointer = false;
   private snake!: Snake;
   private tick = 0;
   private isPlaying = false;
   private playAmount = 0;
   private isActive = true;
   private frame = 0;
   private lastTime = 0;

   constructor(canvas: HTMLCanvasElement, isStill: boolean) {
      this.isStill = isStill;
      this.painter = createPainter(canvas);
      if (isStill) this.intro = 1;
      this.resize();
      this.frame = requestAnimationFrame(this.render);
   }

   resize = () => {
      const { innerWidth: width, innerHeight: height } = window;
      this.aspect = width / height;
      this.painter.resize(width, height);

      const isNarrow = this.aspect < NARROW_ASPECT;
      if (isNarrow !== this.isNarrow) {
         this.isNarrow = isNarrow;
         this.buildVoxels();
      }
      this.buildBoard();
   };

   setProgress(progress: number) {
      this.targetProgress = progress;
      if (this.isStill) this.targetProgress = Math.round(progress);
   }

   setActive(isActive: boolean) {
      if (isActive === this.isActive) return;
      this.isActive = isActive;
      cancelAnimationFrame(this.frame);
      if (isActive) {
         this.lastTime = 0;
         this.frame = requestAnimationFrame(this.render);
      }
   }

   point(clientX: number, clientY: number) {
      this.hasPointer = true;
      this.pointerTarget = {
         x: (clientX / window.innerWidth) * 2 - 1,
         y: 1 - (clientY / window.innerHeight) * 2,
      };
   }

   play() {
      this.isPlaying = true;
      this.buildBoard();
      this.report();
   }

   stop() {
      this.isPlaying = false;
      this.buildBoard();
   }

   turn(direction: Direction) {
      this.snake.turn(direction);
   }

   dispose() {
      cancelAnimationFrame(this.frame);
      this.painter.dispose();
   }

   private get layouts() {
      return this.isNarrow ? NARROW_LAYOUTS : WIDE_LAYOUTS;
   }

   private report() {
      this.onGameChange({ score: this.snake.score, isOver: this.snake.isDead });
   }

   private buildVoxels() {
      this.shapes = createShapes(
         Boolean(this.isNarrow),
         this.painter.isCoarse,
      ).map(shuffled);
      const count = Math.max(...this.shapes.map(({ voxels }) => voxels.length));
      const seeds = Float32Array.from({ length: count * 4 }, (_, index) =>
         index % 4 === 3 ? Math.random() : Math.random() * 2 - 1,
      );
      this.painter.load({
         shapes: this.shapes.map((shape) => packShape(shape, count)),
         seeds,
         count,
      });
   }

   private scaleOf(index: number) {
      const { width, height } = this.shapes[index];
      const layout = this.layouts[index];
      return Math.min(
         (layout.width * VIEW_HEIGHT * this.aspect) / width,
         (layout.height * VIEW_HEIGHT) / height,
      );
   }

   private buildBoard() {
      const lines = nameLines(Boolean(this.isNarrow));
      const text = textCells(lines);
      const cell = this.scaleOf(0) * CELL;
      const side = Math.max(
         1,
         Math.floor(
            ((VIEW_HEIGHT * this.aspect * 0.94) / cell - text.width) / 2,
         ),
      );
      const spareRows = Math.floor((VIEW_HEIGHT * 0.78) / cell) - text.height;
      const vertical = this.isPlaying
         ? Math.max(2, Math.floor(spareRows / 2))
         : 2;
      this.snake = new Snake(lines, {
         left: side,
         right: side,
         top: vertical,
         bottom: vertical,
      });
      this.tick = 0;
   }

   private pose(delta: number) {
      const last = this.shapes.length - 1;
      this.progress = this.isStill
         ? this.targetProgress
         : damp(this.progress, this.targetProgress, 7, delta);
      this.playAmount = damp(this.playAmount, this.isPlaying ? 1 : 0, 5, delta);

      const segment = Math.min(Math.floor(this.progress), last - 1);
      const morph = this.progress - segment;
      const from = this.layouts[segment];
      const to = this.layouts[segment + 1];
      const sway = this.isStill ? 0 : Math.sin(this.time * 0.5) * 0.12;
      const calm = 1 - this.playAmount;

      return {
         segment,
         morph,
         shade: mix(0.9, 0.42, this.playAmount),
         x: mix(from.x, to.x, morph) * VIEW_HEIGHT * this.aspect,
         y: mix(mix(from.y, to.y, morph), 0.01, this.playAmount) * VIEW_HEIGHT,
         scale: mix(this.scaleOf(segment), this.scaleOf(segment + 1), morph),
         tilt:
            mix(from.tilt, to.tilt, morph) * mix(1, 0.5, this.playAmount) -
            this.pointer.y * 0.12 * calm,
         turn:
            mix(from.turn, to.turn, morph) +
            (sway + this.pointer.x * 0.22) * calm,
      };
   }

   private moveSnake(delta: number) {
      const interval = this.isPlaying ? PLAY_TICK : AUTO_TICK;
      if (!this.snake.isDead) this.tick += delta;
      while (this.tick >= interval) {
         this.tick -= interval;
         const { score } = this.snake;
         if (this.isPlaying) this.snake.step();
         else this.snake.autoStep();
         if (
            this.isPlaying &&
            (score !== this.snake.score || this.snake.isDead)
         )
            this.report();
         if (this.snake.isDead) this.tick = 0;
      }
      return this.snake.isDead ? 1 : this.tick / interval;
   }

   private snakeCubes(delta: number): Cube[] {
      const fade = this.intro > 0.7 ? Math.max(0, 1 - this.progress * 5) : 0;
      if (!fade || (this.isStill && !this.isPlaying)) return [];

      const ahead = this.moveSnake(delta);
      const { body, food, left, top } = this.snake;
      const text = textCells(nameLines(Boolean(this.isNarrow)));
      const cube = (x: number, y: number, size: number): Cube => ({
         x: (x - left - (text.width - 1) / 2) * CELL,
         y: ((text.height - 1) / 2 - (y - top)) * CELL,
         size: size * fade * SNAKE_CUBE,
      });

      const cubes = body.map(([x, y], index) => {
         const [oldX, oldY] = body[index + 1] ?? body[index];
         const hasWrapped = Math.abs(x - oldX) + Math.abs(y - oldY) > 1;
         const slide = hasWrapped ? 1 : ahead;
         const taper = 1 - (index / body.length) * 0.35;
         return cube(mix(oldX, x, slide), mix(oldY, y, slide), taper);
      });
      const pulse = 0.62 + Math.sin(this.time * 7) * 0.22;
      return [cube(food[0], food[1], pulse), ...cubes];
   }

   private render = (now: number) => {
      this.frame = requestAnimationFrame(this.render);
      const delta = this.lastTime
         ? Math.min((now - this.lastTime) / 1000, 0.1)
         : 0;
      this.lastTime = now;

      if (!this.isStill) {
         this.time += delta;
         this.intro = Math.min(1, this.intro + delta / 1.8);
         this.pointer = {
            x: damp(this.pointer.x, this.pointerTarget.x, 5, delta),
            y: damp(this.pointer.y, this.pointerTarget.y, 5, delta),
         };
      }

      const isPushing = this.hasPointer && !this.isPlaying && !this.isStill;
      this.painter.paint({
         ...this.pose(delta),
         time: this.time,
         intro: this.intro,
         pointerX: isPushing
            ? (this.pointer.x * VIEW_HEIGHT * this.aspect) / 2
            : FAR_AWAY,
         pointerY: isPushing ? (this.pointer.y * VIEW_HEIGHT) / 2 : FAR_AWAY,
         snake: this.snakeCubes(delta),
      });
   };
}
