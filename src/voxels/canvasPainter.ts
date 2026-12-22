import {
   CAMERA_DISTANCE,
   FOG_FAR,
   FOG_NEAR,
   POINTER_REACH,
   VIEW_HEIGHT,
   type Cloud,
   type Frame,
   type Painter,
} from "./painter";

type Vector = [number, number, number];
type Solid = {
   x: number;
   y: number;
   z: number;
   half: number;
   axes: Vector[];
   shade: number;
};

const DOT_SIZE = 0.25;
const GREYS = Array.from(
   { length: 256 },
   (_, grey) => `rgb(${grey},${grey},${grey})`,
);

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const lightOn = ([x, y, z]: Vector) =>
   Math.min(
      1,
      0.12 +
         0.8 * Math.max(z, 0) +
         0.42 * Math.max(y, 0) +
         0.2 * Math.max(-x, 0),
   );

const rotateAbout = (vector: Vector, axis: Vector, angle: number): Vector => {
   const sin = Math.sin(angle);
   const cos = Math.cos(angle);
   const [x, y, z] = vector;
   const [a, b, c] = axis;
   const along = (a * x + b * y + c * z) * (1 - cos);
   return [
      x * cos + (b * z - c * y) * sin + a * along,
      y * cos + (c * x - a * z) * sin + b * along,
      z * cos + (a * y - b * x) * sin + c * along,
   ];
};

export class CanvasPainter implements Painter {
   readonly isCoarse = true;
   private readonly canvas: HTMLCanvasElement;
   private readonly context: CanvasRenderingContext2D;
   private cloud?: Cloud;
   private width = 1;
   private height = 1;

   constructor(canvas: HTMLCanvasElement) {
      const context = canvas.getContext("2d", { alpha: false });
      if (!context) throw new Error("Canvas is not available");
      this.canvas = canvas;
      this.context = context;
   }

   resize(width: number, height: number) {
      this.width = width;
      this.height = height;
      this.canvas.width = width;
      this.canvas.height = height;
   }

   load(cloud: Cloud) {
      this.cloud = cloud;
   }

   paint(frame: Frame) {
      this.context.fillStyle = "#000";
      this.context.fillRect(0, 0, this.width, this.height);

      const solids = [...this.placeCloud(frame), ...this.placeSnake(frame)];
      solids.sort((one, other) => one.z - other.z);
      solids.forEach((solid) => this.drawSolid(solid));
   }

   dispose() {
      this.cloud = undefined;
   }

   private poser({ tilt, turn, scale, x: left, y: top }: Frame) {
      const [sinX, cosX] = [Math.sin(tilt), Math.cos(tilt)];
      const [sinY, cosY] = [Math.sin(turn), Math.cos(turn)];
      const rotate = ([x, y, z]: Vector): Vector => {
         const depth = cosY * z - sinY * x;
         return [
            cosY * x + sinY * z,
            cosX * y - sinX * depth,
            sinX * y + cosX * depth,
         ];
      };
      const place = (point: Vector): Vector => {
         const [x, y, z] = rotate(point);
         return [x * scale + left, y * scale + top, z * scale];
      };
      const axes: Vector[] = [
         rotate([1, 0, 0]),
         rotate([0, 1, 0]),
         rotate([0, 0, 1]),
      ];
      return { place, axes };
   }

   private placeCloud(frame: Frame) {
      const solids: Solid[] = [];
      if (!this.cloud) return solids;
      const { shapes, seeds, count } = this.cloud;
      const from = shapes[frame.segment];
      const to = shapes[frame.segment + 1];
      const { place, axes } = this.poser(frame);

      for (let index = 0; index < count * 4; index += 4) {
         const seed: Vector = [
            seeds[index],
            seeds[index + 1],
            seeds[index + 2],
         ];
         const delay = seeds[index + 3];
         const step = clamp(frame.morph * 1.7 - delay * 0.7);
         const t = step * step * (3 - 2 * step);
         const arrive = 1 - (1 - clamp(frame.intro * 1.8 - delay * 0.8)) ** 4;
         const loose = Math.max(Math.sin(t * Math.PI), 1 - arrive);
         const at = (part: number) =>
            from[index + part] + (to[index + part] - from[index + part]) * t;
         const half = (at(3) * (1 - loose * 0.2) * frame.scale) / 2;
         if (half < 0.02) continue;

         const target: Vector = [
            at(0) + seed[0] * loose * 30,
            at(1) + seed[1] * loose * 34,
            at(2) + seed[2] * loose * 60,
         ];
         const [x, y, z] = place(target);
         const offX = x - frame.pointerX;
         const offY = y - frame.pointerY;
         const distance = Math.hypot(offX, offY) || 1;
         const near = Math.exp(-(distance * distance) / POINTER_REACH ** 2);
         const wave = Math.sin(
            frame.time * 1.2 + target[0] * 0.12 + target[1] * 0.09,
         );
         const spin = loose * 7 + near * 1.6;
         const length = Math.hypot(...seed) || 1;
         const axis = seed.map((part) => part / length) as Vector;

         solids.push({
            x: x + (offX / distance) * near * POINTER_REACH * 0.16,
            y: y + (offY / distance) * near * POINTER_REACH * 0.16,
            z: z + near * POINTER_REACH * 0.9 + wave * 0.35,
            half,
            axes:
               spin > 0.02
                  ? axes.map((side) => rotateAbout(side, axis, spin))
                  : axes,
            shade: frame.shade,
         });
      }
      return solids;
   }

   private placeSnake(frame: Frame): Solid[] {
      const { place, axes } = this.poser(frame);
      return frame.snake
         .filter(({ size }) => size > 0.01)
         .map(({ x, y, size }) => {
            const [worldX, worldY, worldZ] = place([x, y, 0]);
            const half = (size * frame.scale) / 2;
            return {
               x: worldX,
               y: worldY,
               z: worldZ + 0.01,
               half,
               axes,
               shade: 1,
            };
         });
   }

   private drawSolid({ x, y, z, half, axes, shade }: Solid) {
      const { context, width, height } = this;
      const focal = (height / VIEW_HEIGHT) * CAMERA_DISTANCE;
      const depth = CAMERA_DISTANCE - z;
      if (depth < 5) return;
      const fog = clamp((depth - FOG_NEAR) / (FOG_FAR - FOG_NEAR));
      const tone = shade * (1 - fog * fog * (3 - 2 * fog) * 0.85) * 255;

      if (half < DOT_SIZE / 2) {
         const size = Math.max(1, (half * 2 * focal) / depth);
         context.fillStyle = GREYS[Math.round(tone * 0.8)];
         context.fillRect(
            width / 2 + (x * focal) / depth - size / 2,
            height / 2 - (y * focal) / depth - size / 2,
            size,
            size,
         );
         return;
      }

      for (let side = 0; side < 3; side++) {
         const axis = axes[side];
         const facing = axis[2] * depth - axis[0] * x - axis[1] * y;
         if (Math.abs(facing) <= half) continue;
         const sign = facing > 0 ? 1 : -1;
         const normal: Vector = [
            axis[0] * sign,
            axis[1] * sign,
            axis[2] * sign,
         ];
         const across = axes[(side + 1) % 3];
         const up = axes[(side + 2) % 3];

         context.fillStyle = GREYS[Math.round(lightOn(normal) * tone)];
         context.beginPath();
         for (let corner = 0; corner < 4; corner++) {
            const a = corner === 0 || corner === 3 ? -half : half;
            const b = corner < 2 ? -half : half;
            const scale =
               focal / (depth - normal[2] * half - across[2] * a - up[2] * b);
            context.lineTo(
               width / 2 +
                  (x + normal[0] * half + across[0] * a + up[0] * b) * scale,
               height / 2 -
                  (y + normal[1] * half + across[1] * a + up[1] * b) * scale,
            );
         }
         context.fill();
      }
   }
}
