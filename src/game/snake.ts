export type Cell = [number, number];
export type Direction = "up" | "down" | "left" | "right";

const STEPS: Record<Direction, Cell> = {
   up: [0, -1],
   down: [0, 1],
   left: [-1, 0],
   right: [1, 0],
};

const START_LENGTH = 6;
const POINTS = 10;

export class Snake {
   body: Cell[] = [];
   food: Cell = [0, 0];
   score = 0;
   isDead = false;
   readonly columns: number;
   readonly rows: number;
   private heading: Cell = STEPS.right;
   private queued: Cell[] = [];

   constructor(columns: number, rows: number) {
      this.columns = columns;
      this.rows = rows;
      this.reset();
   }

   reset() {
      const middle = Math.floor(this.rows / 2);
      this.body = Array.from({ length: START_LENGTH }, (_, index): Cell => [
         START_LENGTH + 1 - index,
         middle,
      ]);
      this.heading = STEPS.right;
      this.queued = [];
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
      const [x, y] = this.body[0];
      const next: Cell = [
         (x + this.heading[0] + this.columns) % this.columns,
         (y + this.heading[1] + this.rows) % this.rows,
      ];
      if (this.covers(next, this.body.slice(0, -1))) {
         this.isDead = true;
         return;
      }
      this.body.unshift(next);
      if (this.covers(next, [this.food])) {
         this.score += POINTS;
         this.placeFood();
      } else this.body.pop();
   }

   private covers([x, y]: Cell, cells: Cell[]) {
      return cells.some(([otherX, otherY]) => otherX === x && otherY === y);
   }

   private placeFood() {
      do {
         this.food = [
            Math.floor(Math.random() * this.columns),
            Math.floor(Math.random() * this.rows),
         ];
      } while (this.covers(this.food, this.body));
   }
}
