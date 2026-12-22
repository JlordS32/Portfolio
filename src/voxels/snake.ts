import { textCells, type Cell } from "./glyphs";

export type Direction = "up" | "down" | "left" | "right";

const STEPS: Record<Direction, Cell> = {
   up: [0, -1],
   down: [0, 1],
   left: [-1, 0],
   right: [1, 0],
};

const START_LENGTH = 9;
const POINTS = 10;

const keyOf = ([x, y]: Cell) => `${x},${y}`;

export class Snake {
   body: Cell[] = [];
   food: Cell = [0, 0];
   score = 0;
   isDead = false;
   readonly columns: number;
   readonly rows: number;
   readonly left: number;
   readonly top: number;
   private readonly walls: Set<string>;
   private route: Cell[] = [];
   private heading: Cell = STEPS.right;
   private queued: Cell[] = [];

   constructor(
      lines: string[],
      margin: { left: number; right: number; top: number; bottom: number },
   ) {
      const text = textCells(lines);
      this.left = margin.left;
      this.top = margin.top;
      this.columns = text.width + margin.left + margin.right;
      this.rows = text.height + margin.top + margin.bottom;
      this.walls = new Set(
         text.cells.map(([x, y]) => keyOf([x + margin.left, y + margin.top])),
      );
      this.reset();
   }

   reset() {
      this.body = Array.from({ length: START_LENGTH }, (_, index): Cell => [
         START_LENGTH - index,
         0,
      ]);
      this.heading = STEPS.right;
      this.queued = [];
      this.route = [];
      this.score = 0;
      this.isDead = false;
      this.placeFood();
   }

   turn(direction: Direction) {
      const next = STEPS[direction];
      const last = this.queued.at(-1) ?? this.heading;
      if (next[0] === -last[0] && next[1] === -last[1]) return;
      if (this.queued.length < 2) this.queued.push(next);
   }

   step() {
      this.heading = this.queued.shift() ?? this.heading;
      this.advance(this.ahead(this.body[0], this.heading));
   }

   autoStep() {
      if (!this.route.length) this.route = this.findRoute();
      const next = this.route.shift() ?? this.anyFreeCell();
      if (!next || this.isBlocked(next)) return this.reset();
      this.advance(next);
   }

   private advance(next: Cell) {
      if (this.isBlocked(next)) {
         this.isDead = true;
         return;
      }
      this.body.unshift(next);
      if (keyOf(next) === keyOf(this.food)) {
         this.score += POINTS;
         this.route = [];
         this.placeFood();
      } else this.body.pop();
   }

   private ahead([x, y]: Cell, [stepX, stepY]: Cell): Cell {
      return [
         (x + stepX + this.columns) % this.columns,
         (y + stepY + this.rows) % this.rows,
      ];
   }

   private isBlocked(cell: Cell) {
      const key = keyOf(cell);
      return (
         this.walls.has(key) ||
         this.body.slice(0, -1).some((part) => keyOf(part) === key)
      );
   }

   private placeFood() {
      do {
         this.food = [
            1 + Math.floor(Math.random() * (this.columns - 2)),
            1 + Math.floor(Math.random() * (this.rows - 2)),
         ];
      } while (this.isBlocked(this.food) || !this.isOpen(this.food));
   }

   private isOpen(cell: Cell) {
      const exits = Object.values(STEPS).filter(
         (step) => !this.walls.has(keyOf(this.ahead(cell, step))),
      );
      return exits.length > 2;
   }

   private neighbours([x, y]: Cell) {
      return Object.values(STEPS)
         .map(([stepX, stepY]): Cell => [x + stepX, y + stepY])
         .filter(
            ([nextX, nextY]) =>
               nextX >= 0 &&
               nextY >= 0 &&
               nextX < this.columns &&
               nextY < this.rows,
         );
   }

   private anyFreeCell() {
      return this.neighbours(this.body[0]).find((cell) => !this.isBlocked(cell));
   }

   private findRoute() {
      const start = this.body[0];
      const cameFrom = new Map<string, Cell | null>([[keyOf(start), null]]);
      const queue: Cell[] = [start];
      const target = keyOf(this.food);

      for (let cell = queue.shift(); cell; cell = queue.shift()) {
         if (keyOf(cell) === target) {
            const route: Cell[] = [];
            let current: Cell | null | undefined = cell;
            while (current && keyOf(current) !== keyOf(start)) {
               route.unshift(current);
               current = cameFrom.get(keyOf(current));
            }
            return route;
         }
         for (const next of this.neighbours(cell)) {
            if (cameFrom.has(keyOf(next)) || this.isBlocked(next)) continue;
            cameFrom.set(keyOf(next), cell);
            queue.push(next);
         }
      }
      return [];
   }
}
