import * as THREE from "three";

const vertexShader = /* glsl */ `
  void main() {
    // Covers the screen whatever the camera does.
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec2 uSize;
  uniform float uRadius;
  uniform float uOpen;
  uniform float uTime;
  uniform vec3 uBackground;
  uniform vec3 uHot;
  uniform vec3 uCool;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), f.x), f.y);
  }

  // Streaks of gas that wind around the hole, faster the closer they are.
  float gas(float radius, float angle) {
    float turn = angle + uTime * 0.9 / pow(max(radius, 1.0), 1.5);
    vec2 around = vec2(cos(turn), sin(turn));
    float coarse = noise(around * 3.0 + radius * 5.0);
    float fine = noise(around * 9.0 + radius * 17.0);
    return 0.25 + coarse * 0.75 + fine * fine * 0.9;
  }

  float starsBehind(vec2 p) {
    vec2 cell = floor(p * 14.0);
    vec2 spot = vec2(hash(cell + 3.1), hash(cell + 7.7)) * 0.8 + 0.1;
    float d = length(fract(p * 14.0) - spot);
    return step(0.86, hash(cell)) * exp(-d * d * 220.0) * (0.3 + 0.7 * hash(cell + 1.3));
  }

  void main() {
    // In units of the shadow's radius, which grows as the hole comes closer.
    vec2 p = (gl_FragCoord.xy - uSize * 0.5) / (uRadius * mix(0.2, 1.0, uOpen));
    float r = length(p);

    // Gravity bends the light of the stars behind.
    vec2 bent = p * (1.0 - 1.6 / max(r * r, 1.6));
    vec3 color = uBackground + vec3(0.7, 0.8, 1.0) * starsBehind(bent) * 0.6;

    // The disc's near-side light brightens where it turns toward us.
    float beam = 1.0 - 0.45 * clamp(p.x / 2.5, -1.0, 1.0);

    // The far side of the disc, bent up over the top and faintly under the bottom.
    float arc = smoothstep(1.02, 1.12, r) * exp(-(r - 1.1) * 3.2);
    float lift = mix(0.3, 1.0, smoothstep(-0.6, 0.8, p.y / max(r, 0.001)));
    color += mix(uCool, uHot, exp(-(r - 1.1) * 2.6)) * arc * lift * gas(r * 1.6, atan(p.y, p.x)) * beam * 0.45;

    color *= smoothstep(0.985, 1.015, r);
    color += uHot * exp(-pow((r - 1.04) * 38.0, 2.0)) * 0.7;

    // The disc itself, seen nearly edge-on. Its near half crosses in front of the shadow.
    float c = cos(0.12);
    float s = sin(0.12);
    vec2 q = mat2(c, -s, s, c) * p;
    vec2 flat_ = vec2(q.x, q.y / 0.2);
    float rd = length(flat_);
    float band = smoothstep(1.25, 1.6, rd) * (1.0 - smoothstep(2.0, 3.8, rd));
    float near = 1.0 - smoothstep(-0.03, 0.03, q.y);
    float seen = max(near, smoothstep(0.98, 1.02, r));
    float density = band * gas(rd, atan(flat_.y, flat_.x)) * seen;
    color = mix(color, color * 0.25, clamp(density, 0.0, 1.0));
    color += mix(uHot, uCool, smoothstep(1.4, 3.2, rd)) * density * beam * 0.5;

    gl_FragColor = vec4(color, smoothstep(0.0, 1.0, uOpen));
  }
`;

/** A black hole drawn over the whole view. Its colors are the galaxy's gold core and blue edge. */
export function createBlackHole(background: number) {
  const uniforms = {
    uSize: { value: new THREE.Vector2(1, 1) },
    uRadius: { value: 1 },
    uOpen: { value: 0 },
    uTime: { value: 0 },
    uBackground: { value: new THREE.Color(background) },
    uHot: { value: new THREE.Color("#ffd696") },
    uCool: { value: new THREE.Color("#5f7fe0") },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthTest: false, depthWrite: false });
  const geometry = new THREE.PlaneGeometry(2, 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  mesh.visible = false;
  return {
    mesh,
    uniforms,
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
