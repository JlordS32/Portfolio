export const FIELD_OF_VIEW = 32;
export const VIEW_HEIGHT = 100;
export const CAMERA_DISTANCE =
   VIEW_HEIGHT / 2 / Math.tan((FIELD_OF_VIEW * Math.PI) / 360);
export const FOG_NEAR = CAMERA_DISTANCE - 10;
export const FOG_FAR = CAMERA_DISTANCE + 70;
export const POINTER_REACH = 11;

export type Cube = { x: number; y: number; size: number };

export type Frame = {
   segment: number;
   morph: number;
   time: number;
   intro: number;
   shade: number;
   pointerX: number;
   pointerY: number;
   x: number;
   y: number;
   scale: number;
   tilt: number;
   turn: number;
   snake: Cube[];
};

export type Cloud = { shapes: Float32Array[]; seeds: Float32Array; count: number };

export type Painter = {
   isCoarse: boolean;
   resize: (width: number, height: number) => void;
   load: (cloud: Cloud) => void;
   paint: (frame: Frame) => void;
   dispose: () => void;
};
