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
import {
   CAMERA_DISTANCE,
   FIELD_OF_VIEW,
   FOG_FAR,
   FOG_NEAR,
   POINTER_REACH,
   type Cloud,
   type Frame,
   type Painter,
} from "./painter";
import { fragmentShader, snakeVertexShader, vertexShader } from "./shaders";

const MAX_CUBES = 400;
const MAX_PIXEL_RATIO = 1.75;

export class GlPainter implements Painter {
   readonly isCoarse = false;
   private readonly renderer: WebGLRenderer;
   private readonly scene = new Scene();
   private readonly camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 1, 600);
   private readonly group = new Group();
   private readonly matrix = new Matrix4();
   private readonly snake: InstancedMesh;
   private readonly uniforms = {
      uMorph: { value: 0 },
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uReach: { value: POINTER_REACH },
      uPointer: { value: new Vector2(999, 999) },
      uShade: { value: 1 },
      uNear: { value: FOG_NEAR },
      uFar: { value: FOG_FAR },
   };
   private mesh?: Mesh;
   private shapes: Float32Array[] = [];
   private segment = -1;

   constructor(canvas: HTMLCanvasElement) {
      this.renderer = new WebGLRenderer({ canvas, antialias: true });
      this.renderer.setClearColor(0x000000);
      this.camera.position.z = CAMERA_DISTANCE;
      this.snake = new InstancedMesh(
         new BoxGeometry(1, 1, 1),
         new ShaderMaterial({
            vertexShader: snakeVertexShader,
            fragmentShader,
            uniforms: { ...this.uniforms, uShade: { value: 1 } },
         }),
         MAX_CUBES,
      );
      this.snake.instanceMatrix.setUsage(DynamicDrawUsage);
      this.snake.frustumCulled = false;
      this.group.add(this.snake);
      this.scene.add(this.group);
   }

   resize(width: number, height: number) {
      this.renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO));
      this.renderer.setSize(width, height, false);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
   }

   load({ shapes, seeds, count }: Cloud) {
      this.mesh?.geometry.dispose();
      if (this.mesh) this.group.remove(this.mesh);
      this.shapes = shapes;
      this.segment = -1;

      const box = new BoxGeometry(1, 1, 1);
      const geometry = new InstancedBufferGeometry();
      geometry.index = box.index;
      geometry.setAttribute("position", box.getAttribute("position"));
      geometry.setAttribute("normal", box.getAttribute("normal"));
      geometry.setAttribute("aSeed", new InstancedBufferAttribute(seeds, 4));
      geometry.instanceCount = count;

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

   paint(frame: Frame) {
      this.showSegment(frame.segment);
      this.uniforms.uMorph.value = frame.morph;
      this.uniforms.uTime.value = frame.time;
      this.uniforms.uIntro.value = frame.intro;
      this.uniforms.uShade.value = frame.shade;
      this.uniforms.uPointer.value.set(frame.pointerX, frame.pointerY);
      this.group.position.set(frame.x, frame.y, 0);
      this.group.scale.setScalar(frame.scale);
      this.group.rotation.set(frame.tilt, frame.turn, 0);
      this.placeSnake(frame.snake);
      this.renderer.render(this.scene, this.camera);
   }

   dispose() {
      this.mesh?.geometry.dispose();
      this.snake.geometry.dispose();
      this.renderer.dispose();
   }

   private showSegment(segment: number) {
      if (segment === this.segment || !this.mesh) return;
      this.segment = segment;
      const { geometry } = this.mesh;
      const attribute = (index: number) =>
         new InstancedBufferAttribute(this.shapes[index], 4);
      geometry.setAttribute("aFrom", attribute(segment));
      geometry.setAttribute("aTo", attribute(segment + 1));
   }

   private placeSnake(cubes: Frame["snake"]) {
      this.snake.visible = cubes.length > 0;
      this.snake.count = Math.min(cubes.length, MAX_CUBES);
      for (let index = 0; index < this.snake.count; index++) {
         const { x, y, size } = cubes[index];
         this.matrix.makeScale(size, size, size);
         this.matrix.setPosition(x, y, 0);
         this.snake.setMatrixAt(index, this.matrix);
      }
      this.snake.instanceMatrix.needsUpdate = true;
   }
}
