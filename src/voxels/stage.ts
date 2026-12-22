import {
   BoxGeometry,
   DynamicDrawUsage,
   Group,
   InstancedBufferAttribute,
   InstancedBufferGeometry,
   InstancedMesh,
   Matrix4,
   Mesh,
   PerspectiveCamera,
   Scene,
   ShaderMaterial,
   Vector2,
   WebGLRenderer,
} from "three";
import { fragmentShader, vertexShader } from "./shaders";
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

const VIEW_HEIGHT = 100;
const FIELD_OF_VIEW = 32;
const CAMERA_DISTANCE =
   VIEW_HEIGHT / 2 / Math.tan((FIELD_OF_VIEW * Math.PI) / 360);
const MAX_SNAKE = 400;
const AUTO_TICK = 0.09;
const PLAY_TICK = 0.115;
const NARROW_ASPECT = 0.85;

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

const snakeVertexShader = `
varying vec3 vNormal;
varying float vDepth;
void main() {
  vec4 view = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
  vNormal = normalize(mat3(modelMatrix) * normal);
  vDepth = -view.z;
  gl_Position = projectionMatrix * view;
}
`;

const mix = (from: number, to: number, t: number) => from + (to - from) * t;

const damp = (from: number, to: number, speed: number, delta: number) =>
   mix(from, to, 1 - Math.exp(-speed * delta));

const packShape = ({ voxels }: Shape, count: number) => {
   const packed = new Float32Array(count * 4);
   for (let index = 0; index < count; index++) {
      const isSpare = index >= voxels.length;
      const voxel = voxels[index % voxels.length];
      packed.set(isSpare ? [voxel[0], voxel[1], voxel[2], 0] : voxel, index * 4);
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

export class VoxelStage {
   onGameChange: (state: GameState) => void = () => {};

   private readonly renderer: WebGLRenderer;
   private readonly scene = new Scene();
   private readonly camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 1, 600);
   private readonly group = new Group();
   private readonly uniforms = {
      uMorph: { value: 0 },
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uReach: { value: 11 },
      uPointer: { value: new Vector2(999, 999) },
      uShade: { value: 1 },
      uNear: { value: CAMERA_DISTANCE - 10 },
      uFar: { value: CAMERA_DISTANCE + 70 },
   };
   private readonly snakeMesh: InstancedMesh;
   private readonly matrix = new Matrix4();
   private readonly isStill: boolean;
   private mesh?: Mesh;
   private shapes: Shape[] = [];
   private packed: Float32Array[] = [];
   private isNarrow?: boolean;
   private aspect = 1;
   private segment = -1;
   private progress = 0;
   private targetProgress = 0;
   private pointer = new Vector2(0, 0);
   private pointerTarget = new Vector2(0, 0);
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
      this.renderer = new WebGLRenderer({ canvas, antialias: true });
      this.renderer.setClearColor(0x000000);
      this.camera.position.z = CAMERA_DISTANCE;
      this.snakeMesh = new InstancedMesh(
         new BoxGeometry(CELL * 0.88, CELL * 0.88, CELL * 0.88),
         new ShaderMaterial({
            vertexShader: snakeVertexShader,
            fragmentShader,
            uniforms: { ...this.uniforms, uShade: { value: 1 } },
         }),
         MAX_SNAKE,
      );
      this.snakeMesh.instanceMatrix.setUsage(DynamicDrawUsage);
      this.snakeMesh.frustumCulled = false;
      this.group.add(this.snakeMesh);
      this.scene.add(this.group);
      if (isStill) this.uniforms.uIntro.value = 1;
      this.resize();
      this.frame = requestAnimationFrame(this.render);
   }

   resize = () => {
      const { innerWidth: width, innerHeight: height } = window;
      this.aspect = width / height;
      this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
      this.renderer.setSize(width, height, false);
      this.camera.aspect = this.aspect;
      this.camera.updateProjectionMatrix();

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
      this.pointerTarget.set(
         (clientX / window.innerWidth) * 2 - 1,
         1 - (clientY / window.innerHeight) * 2,
      );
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
      this.mesh?.geometry.dispose();
      this.snakeMesh.geometry.dispose();
      this.renderer.dispose();
   }

   private get layouts() {
      return this.isNarrow ? NARROW_LAYOUTS : WIDE_LAYOUTS;
   }

   private report() {
      this.onGameChange({ score: this.snake.score, isOver: this.snake.isDead });
   }

   private buildVoxels() {
      this.mesh?.geometry.dispose();
      if (this.mesh) this.group.remove(this.mesh);

      this.shapes = createShapes(Boolean(this.isNarrow)).map(shuffled);
      const count = Math.max(...this.shapes.map(({ voxels }) => voxels.length));
      this.packed = this.shapes.map((shape) => packShape(shape, count));
      this.segment = -1;

      const box = new BoxGeometry(1, 1, 1);
      const geometry = new InstancedBufferGeometry();
      geometry.index = box.index;
      geometry.setAttribute("position", box.getAttribute("position"));
      geometry.setAttribute("normal", box.getAttribute("normal"));
      geometry.instanceCount = count;

      const seeds = new Float32Array(count * 4);
      for (let index = 0; index < count; index++)
         seeds.set(
            [
               Math.random() * 2 - 1,
               Math.random() * 2 - 1,
               Math.random() * 2 - 1,
               Math.random(),
            ],
            index * 4,
         );
      geometry.setAttribute("aSeed", new InstancedBufferAttribute(seeds, 4));

      this.mesh = new Mesh(
         geometry,
         new ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms: this.uniforms,
         }),
      );
      this.mesh.frustumCulled = false;
      this.group.add(this.mesh);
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
         Math.floor(((VIEW_HEIGHT * this.aspect * 0.94) / cell - text.width) / 2),
      );
      const spareRows = Math.floor((VIEW_HEIGHT * 0.78) / cell) - text.height;
      const vertical = this.isPlaying ? Math.max(2, Math.floor(spareRows / 2)) : 2;
      this.snake = new Snake(lines, {
         left: side,
         right: side,
         top: vertical,
         bottom: vertical,
      });
      this.tick = 0;
   }

   private loadSegment(segment: number) {
      if (segment === this.segment || !this.mesh) return;
      this.segment = segment;
      const { geometry } = this.mesh;
      geometry.setAttribute(
         "aFrom",
         new InstancedBufferAttribute(this.packed[segment], 4),
      );
      geometry.setAttribute(
         "aTo",
         new InstancedBufferAttribute(this.packed[segment + 1], 4),
      );
   }

   private placeGroup(delta: number) {
      const last = this.shapes.length - 1;
      this.progress = this.isStill
         ? this.targetProgress
         : damp(this.progress, this.targetProgress, 7, delta);
      const segment = Math.min(Math.floor(this.progress), last - 1);
      const t = this.progress - segment;
      this.loadSegment(segment);
      this.uniforms.uMorph.value = t;

      const from = this.layouts[segment];
      const to = this.layouts[segment + 1];
      const time = this.uniforms.uTime.value;
      const width = VIEW_HEIGHT * this.aspect;
      const sway = this.isStill ? 0 : Math.sin(time * 0.5) * 0.12;
      const calm = 1 - this.playAmount;

      this.playAmount = damp(this.playAmount, this.isPlaying ? 1 : 0, 5, delta);
      this.uniforms.uShade.value = mix(0.9, 0.42, this.playAmount);
      this.group.position.set(
         mix(from.x, to.x, t) * width,
         mix(mix(from.y, to.y, t), 0.01, this.playAmount) * VIEW_HEIGHT,
         0,
      );
      this.group.scale.setScalar(
         mix(this.scaleOf(segment), this.scaleOf(segment + 1), t),
      );
      this.group.rotation.set(
         mix(from.tilt, to.tilt, t) * mix(1, 0.5, this.playAmount) -
            this.pointer.y * 0.12 * calm,
         mix(from.turn, to.turn, t) + (sway + this.pointer.x * 0.22) * calm,
         0,
      );
   }

   private placeSnake(delta: number) {
      const fade = Math.max(0, 1 - this.progress * 5);
      this.snakeMesh.visible = fade > 0 && (!this.isStill || this.isPlaying);
      if (!this.snakeMesh.visible) return;

      const interval = this.isPlaying ? PLAY_TICK : AUTO_TICK;
      if (!this.snake.isDead) this.tick += delta;
      while (this.tick >= interval) {
         this.tick -= interval;
         const { score } = this.snake;
         if (this.isPlaying) this.snake.step();
         else this.snake.autoStep();
         if (this.isPlaying && (score !== this.snake.score || this.snake.isDead))
            this.report();
         if (this.snake.isDead) this.tick = 0;
      }

      const { body, food, left, top } = this.snake;
      const text = textCells(nameLines(Boolean(this.isNarrow)));
      const offsetX = ((text.width - 1) / 2) * CELL;
      const offsetY = ((text.height - 1) / 2) * CELL;
      const ahead = this.snake.isDead ? 1 : this.tick / interval;
      const arrive = this.uniforms.uIntro.value > 0.7 ? 1 : 0;

      const place = (index: number, x: number, y: number, size: number) => {
         this.matrix.makeScale(size, size, size);
         this.matrix.setPosition(
            (x - left) * CELL - offsetX,
            offsetY - (y - top) * CELL,
            0,
         );
         this.snakeMesh.setMatrixAt(index, this.matrix);
      };

      const length = Math.min(body.length, MAX_SNAKE - 1);
      for (let index = 0; index < length; index++) {
         const [x, y] = body[index];
         const [oldX, oldY] = body[index + 1] ?? body[index];
         const hasWrapped = Math.abs(x - oldX) + Math.abs(y - oldY) > 1;
         const slide = hasWrapped ? 1 : ahead;
         const taper = 1 - (index / length) * 0.35;
         place(
            index,
            mix(oldX, x, slide),
            mix(oldY, y, slide),
            taper * fade * arrive,
         );
      }
      const pulse = 0.62 + Math.sin(this.uniforms.uTime.value * 7) * 0.22;
      place(length, food[0], food[1], pulse * fade * arrive);
      this.snakeMesh.count = length + 1;
      this.snakeMesh.instanceMatrix.needsUpdate = true;
   }

   private render = (now: number) => {
      this.frame = requestAnimationFrame(this.render);
      const delta = this.lastTime ? Math.min((now - this.lastTime) / 1000, 0.1) : 0;
      this.lastTime = now;

      if (!this.isStill) {
         this.uniforms.uTime.value += delta;
         this.uniforms.uIntro.value = Math.min(
            1,
            this.uniforms.uIntro.value + delta / 1.8,
         );
         this.pointer.x = damp(this.pointer.x, this.pointerTarget.x, 5, delta);
         this.pointer.y = damp(this.pointer.y, this.pointerTarget.y, 5, delta);
         if (this.hasPointer && !this.isPlaying)
            this.uniforms.uPointer.value.set(
               (this.pointer.x * VIEW_HEIGHT * this.aspect) / 2,
               (this.pointer.y * VIEW_HEIGHT) / 2,
            );
         else this.uniforms.uPointer.value.set(999, 999);
      }

      this.placeGroup(delta);
      this.placeSnake(delta);
      this.renderer.render(this.scene, this.camera);
   };
}
