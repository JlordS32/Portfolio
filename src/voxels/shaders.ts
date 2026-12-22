export const vertexShader = `
attribute vec4 aFrom;
attribute vec4 aTo;
attribute vec4 aSeed;
uniform float uMorph;
uniform float uTime;
uniform float uIntro;
uniform float uReach;
uniform vec2 uPointer;
varying vec3 vNormal;
varying float vDepth;

mat3 spin(vec3 axis, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  float o = 1.0 - c;
  return mat3(
    o * axis.x * axis.x + c, o * axis.x * axis.y - axis.z * s, o * axis.z * axis.x + axis.y * s,
    o * axis.x * axis.y + axis.z * s, o * axis.y * axis.y + c, o * axis.y * axis.z - axis.x * s,
    o * axis.z * axis.x - axis.y * s, o * axis.y * axis.z + axis.x * s, o * axis.z * axis.z + c
  );
}

void main() {
  float k = clamp(uMorph * 1.7 - aSeed.w * 0.7, 0.0, 1.0);
  k = k * k * (3.0 - 2.0 * k);
  float arrive = clamp(uIntro * 1.8 - aSeed.w * 0.8, 0.0, 1.0);
  arrive = 1.0 - pow(1.0 - arrive, 4.0);
  float loose = max(sin(k * 3.14159265), 1.0 - arrive);
  vec4 target = mix(aFrom, aTo, k);
  vec3 axis = normalize(aSeed.xyz + 0.001);
  mat3 turn = spin(axis, loose * 7.0);
  vec3 centre = target.xyz + aSeed.xyz * loose * vec3(30.0, 34.0, 60.0);
  vec4 world = modelMatrix * vec4(centre, 1.0);
  float near = exp(-dot(world.xy - uPointer, world.xy - uPointer) / (uReach * uReach));
  mat3 nudge = spin(axis, near * 1.6);
  float wave = sin(uTime * 1.2 + centre.x * 0.12 + centre.y * 0.09) * 0.35;
  vec3 local = nudge * turn * position * target.w * mix(1.0, 0.8, loose);
  world = modelMatrix * vec4(centre + local, 1.0);
  world.z += near * uReach * 0.9 + wave;
  world.xy += normalize(world.xy - uPointer + 0.001) * near * uReach * 0.16;
  vNormal = normalize(mat3(modelMatrix) * nudge * turn * normal);
  vec4 view = viewMatrix * world;
  vDepth = -view.z;
  gl_Position = projectionMatrix * view;
}
`;

export const fragmentShader = `
uniform float uNear;
uniform float uFar;
uniform float uShade;
varying vec3 vNormal;
varying float vDepth;

void main() {
  vec3 n = normalize(vNormal);
  float light = 0.12 + 0.8 * max(n.z, 0.0) + 0.42 * max(n.y, 0.0) + 0.2 * max(-n.x, 0.0);
  float fog = 1.0 - smoothstep(uNear, uFar, vDepth) * 0.85;
  gl_FragColor = vec4(vec3(min(light, 1.0) * fog * uShade), 1.0);
}
`;

export const snakeVertexShader = `
varying vec3 vNormal;
varying float vDepth;
void main() {
  vec4 view = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
  vNormal = normalize(mat3(modelMatrix) * normal);
  vDepth = -view.z;
  gl_Position = projectionMatrix * view;
}
`;
