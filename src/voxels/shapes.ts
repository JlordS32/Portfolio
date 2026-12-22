import { textCells } from "./glyphs";

export type Voxel = [x: number, y: number, z: number, size: number];

export type Shape = { voxels: Voxel[]; width: number; height: number };

const FULL = 0.92;
const DOT = 0.42;

export const CELL = 3;

const coarseTextShape = (lines: string[], scale: number): Shape => {
   const { cells, width, height } = textCells(lines);
   return {
      voxels: cells.map(([x, y]) => [
         (x - (width - 1) / 2) * scale,
         ((height - 1) / 2 - y) * scale,
         0,
         scale * 0.95,
      ]),
      width: width * scale,
      height: height * scale,
   };
};

const textShape = (lines: string[], scale: number, depth: number): Shape => {
   const { cells, width, height } = textCells(lines);
   const voxels: Voxel[] = [];
   const offsetX = (width * scale - 1) / 2;
   const offsetY = (height * scale - 1) / 2;

   for (const [cellX, cellY] of cells)
      for (let x = 0; x < scale; x++)
         for (let y = 0; y < scale; y++)
            for (let z = 0; z < depth; z++)
               voxels.push([
                  cellX * scale + x - offsetX,
                  offsetY - cellY * scale - y,
                  z - (depth - 1) / 2,
                  FULL,
               ]);

   return { voxels, width: width * scale, height: height * scale };
};

const SCREEN_SNAKE = new Set([
   "4,23",
   "5,23",
   "6,23",
   "7,23",
   "7,22",
   "7,21",
   "8,21",
   "9,21",
   "10,21",
   "4,20",
]);

const phone = (): Shape => {
   const width = 15;
   const height = 34;
   const depth = 5;
   const voxels: Voxel[] = [];
   const place = (x: number, y: number, z: number, size: number) =>
      voxels.push([x - (width - 1) / 2, y - (height - 1) / 2, z - 2, size]);

   for (let x = 0; x < width; x++)
      for (let y = 0; y < height; y++) {
         const cornerX = Math.min(x, width - 1 - x);
         const cornerY = Math.min(y, height - 1 - y);
         if (cornerX + cornerY < 2) continue;
         const isRim =
            cornerX === 0 || cornerY === 0 || cornerX + cornerY === 2;
         const isScreen = x > 2 && x < 12 && y > 18 && y < 26;
         const isKeypad = x > 1 && x < 13 && y > 1 && y < 14;

         if (isRim) for (let z = 0; z < depth; z++) place(x, y, z, FULL);
         else {
            place(x, y, 0, isScreen || isKeypad ? 0 : FULL);
            if (isScreen)
               place(
                  x,
                  y,
                  depth - 1,
                  SCREEN_SNAKE.has(`${x},${y}`) ? FULL : 0.16,
               );
            else place(x, y, depth - 1, isKeypad ? 0 : FULL);
         }
      }

   for (let row = 0; row < 4; row++)
      for (let column = 0; column < 3; column++)
         for (let x = 0; x < 3; x++)
            for (let y = 0; y < 2; y++)
               place(2 + column * 4 + x, 2 + row * 3 + y, depth - 1, FULL);
   for (let x = 5; x < 10; x++) place(x, 15.5, depth, FULL);
   for (let y = 31; y < 33; y++)
      for (let x = 6; x < 9; x++) place(x, y, depth, FULL);

   return { voxels, width, height };
};

const PROMPT = new Set([
   "6,14",
   "7,13",
   "8,12",
   "7,11",
   "6,10",
   "11,10",
   "12,10",
   "13,10",
   "14,10",
]);

const laptop = (): Shape => {
   const width = 34;
   const lid = 22;
   const lean = 0.28;
   const voxels: Voxel[] = [];

   for (let x = 0; x < width; x++) {
      const left = x - (width - 1) / 2;
      for (let z = 0; z < lid; z++) {
         const isRim = x === 0 || x === width - 1 || z === 0 || z === lid - 1;
         const isKey = x > 2 && x < width - 3 && z > 2 && z < 12 && z % 2 === 1;
         const isPad = x > 11 && x < 22 && z > 13 && z < 20;
         voxels.push([left, -11, z - 6, isRim || isPad ? FULL : DOT]);
         if (isKey && x % 4 !== 3) voxels.push([left, -10.2, z - 6, 0.8]);
      }
      for (let y = 0; y < lid; y++) {
         const isRim = x === 0 || x === width - 1 || y === 0 || y === lid - 1;
         const size = isRim || PROMPT.has(`${x},${y + 3}`) ? FULL : 0.16;
         voxels.push([
            left,
            -10 + y * Math.cos(lean),
            -7 - y * Math.sin(lean),
            size,
         ]);
      }
   }

   return { voxels, width: 38, height: 32 };
};

const LAYERS = [4, 6, 6, 3];

const network = (): Shape => {
   const voxels: Voxel[] = [];
   const spacing = 15;
   const layers = LAYERS.map((count, layer) =>
      Array.from({ length: count }, (_, index) => {
         const angle = (index / count) * Math.PI * 2 + layer * 0.5;
         const radius = count > 4 ? 14 : 9;
         return [
            (layer - (LAYERS.length - 1) / 2) * spacing,
            Math.sin(angle) * radius,
            Math.cos(angle) * radius,
         ];
      }),
   );

   layers.forEach((nodes, layer) =>
      nodes.forEach(([x, y, z]) => {
         for (let i = 0; i < 27; i++)
            voxels.push([
               x + (i % 3) - 1,
               y + (Math.floor(i / 3) % 3) - 1,
               z + Math.floor(i / 9) - 1,
               FULL,
            ]);
         for (const [nextX, nextY, nextZ] of layers[layer + 1] ?? [])
            for (let step = 1; step < 15; step++) {
               const t = step / 15;
               voxels.push([
                  x + (nextX - x) * t,
                  y + (nextY - y) * t,
                  z + (nextZ - z) * t,
                  0.2,
               ]);
            }
      }),
   );

   return { voxels, width: 52, height: 36 };
};

export const nameLines = (isNarrow: boolean) =>
   isNarrow ? ["JAY", "LOU"] : ["JAYLOU"];

export const createShapes = (isNarrow: boolean, isCoarse: boolean): Shape[] => {
   const text = (lines: string[], scale: number, depth: number) =>
      isCoarse ? coarseTextShape(lines, scale) : textShape(lines, scale, depth);

   return [
      text(nameLines(isNarrow), CELL, 3),
      phone(),
      laptop(),
      text(["HELLO", "WORLD"], 3, 2),
      network(),
      text([";)"], 6, 6),
   ];
};
