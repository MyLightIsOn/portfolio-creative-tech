import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { createBlackHole } from "./blackHole";
import type { Star } from "@/lib/layout";
import { starColor } from "@/lib/starColor";
import type { Dataset, Project } from "@/lib/types";

export type GalaxyScene = {
  setProgress(p: number): void;
  setActiveProject(id: string | null): void;
  setHeld(held: boolean): void;
  screenPositions(): Float32Array;
  screenPosition(starIndex: number): { x: number; y: number };
  flyTo(starIndex: number): Promise<void>;
  /** Flies into the galaxy's center and reveals the black hole, or comes back out. */
  setBlackHole(open: boolean): void;
  dispose(): void;
};

const BACKGROUND = 0x04050a;
const TILT = THREE.MathUtils.degToRad(35);
const FOV = 45;
const RADIUS = 128;
const SPIN = 0.012; // radians per second
const BLOOM = { strength: 0.55, radius: 0.25, threshold: 0.35 };
// The disc is a solid sheet of light, so it needs far less glow than separate stars.
const HOLE_GLOW = 0.22;
// Aim below the middle: perspective makes the near half of the disc look larger.
const CENTER = new THREE.Vector3(0, -16, 0);
const CORE = new THREE.Vector3();
// The flight into the black hole: how long it takes and how close it gets.
const HOLE_SECONDS = 2.4;
const CORE_DISTANCE = 16;

const vertexShader = /* glsl */ `
  attribute float aT;
  attribute float aProject;
  attribute float aPhase;
  attribute float aSize;
  attribute float aNewest;
  attribute float aGlint;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uProgress;
  uniform float uScale;
  uniform float uActive;
  uniform float uMix;
  uniform float uMotion;
  uniform vec3 uTints[PROJECT_COUNT];
  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlint;

  void main() {
    float lit = smoothstep(aT - 0.001, aT + 0.03, uProgress * 1.031);
    float twinkle = 1.0 + uMotion * 0.18 * sin(uTime * (0.5 + aPhase) + aPhase * 40.0);
    float pulse = aNewest * (0.5 + 0.5 * sin(uTime * 1.6)) * uMotion;

    float chosen = step(abs(aProject - uActive), 0.5);
    float anyActive = step(-0.5, uActive);
    vec3 color = aColor;
    if (chosen > 0.5) color = mix(color, uTints[int(aProject)], uMix);
    float dim = mix(1.0, 0.2, anyActive * (1.0 - chosen) * uMix);

    vColor = color;
    vGlint = max(aGlint, aNewest);
    vAlpha = lit * dim * min(1.0, (0.7 + 0.3 * aPhase) * twinkle + aNewest);

    vec4 view = modelViewMatrix * vec4(position, 1.0);
    float size = aSize * (1.0 + 0.35 * chosen * uMix) + aNewest * (8.0 + 5.0 * pulse);
    // Glinting stars need a bigger sprite to hold their rays.
    gl_PointSize = size * (1.0 + 1.6 * vGlint) * uScale / -view.z;
    gl_Position = projectionMatrix * view;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlint;

  void main() {
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float edge = length(p);
    // Keep the star itself the same size inside a bigger glinting sprite.
    float d = edge * (1.0 + 1.6 * vGlint);
    float core = exp(-d * d * 14.0);
    float halo = pow(max(0.0, 1.0 - d), 3.0) * 0.22;
    vec2 q = abs(p);
    float rays = (exp(-q.y * 45.0) + exp(-q.x * 45.0)) * pow(max(0.0, 1.0 - edge), 2.0) * 0.5 * vGlint;
    // A white-hot center inside a colored glow.
    vec3 color = mix(vColor, vec3(1.0), core * 0.4);
    gl_FragColor = vec4(color, (core * 1.2 + halo + rays) * vAlpha);
  }
`;

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function createGalaxyScene(
  canvas: HTMLCanvasElement,
  stars: Star[],
  data: Dataset,
  projects: Project[],
  { reducedMotion, blackHole }: { reducedMotion: boolean; blackHole: boolean },
): GalaxyScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });

  const count = stars.length;
  const position = new Float32Array(count * 3);
  const aT = new Float32Array(count);
  const aProject = new Float32Array(count);
  const aPhase = new Float32Array(count);
  const aSize = new Float32Array(count);
  const aNewest = new Float32Array(count);
  const aGlint = new Float32Array(count);
  const aColor = new Float32Array(count * 3);
  const color = new THREE.Color();
  stars.forEach((star, i) => {
    position.set([star.x, star.y, star.z], i * 3);
    aT[i] = star.t;
    aProject[i] = projects.findIndex((p) => p.id === data.repos[star.repo].project);
    aPhase[i] = ((i * 0.6180339887) % 1 + 1) % 1;
    // Mostly small stars with a few large ones.
    const magnitude = (i * 0.5698402911) % 1;
    aSize[i] = 3.2 + 9 * Math.pow(magnitude, 7);
    aGlint[i] = magnitude > 0.993 ? 1 : 0;
    color.set(starColor(star.x, star.y, i)).toArray(aColor, i * 3);
  });
  if (count) aNewest[count - 1] = 1;

  const geometry = new THREE.BufferGeometry();
  for (const [name, array, size] of [
    ["position", position, 3],
    ["aT", aT, 1],
    ["aProject", aProject, 1],
    ["aPhase", aPhase, 1],
    ["aSize", aSize, 1],
    ["aNewest", aNewest, 1],
    ["aGlint", aGlint, 1],
    ["aColor", aColor, 3],
  ] as const)
    geometry.setAttribute(name, new THREE.BufferAttribute(array, size));

  const uniforms = {
    uTime: { value: 0 },
    uProgress: { value: reducedMotion ? 1 : 0 },
    uScale: { value: 1 },
    uActive: { value: -1 },
    uMix: { value: 0 },
    uMotion: { value: reducedMotion ? 0 : 1 },
    uTints: { value: projects.map((p) => new THREE.Color(p.tint)) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    defines: { PROJECT_COUNT: projects.length },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const galaxy = new THREE.Points(geometry, material);
  galaxy.frustumCulled = false;
  const scene = new THREE.Scene();
  // Set on the scene, not the renderer, so it is color-converted for the glow's buffers.
  scene.background = new THREE.Color(BACKGROUND);
  scene.add(galaxy);
  const hole = createBlackHole(BACKGROUND);
  scene.add(hole.mesh);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 3000);
  const composer = new EffectComposer(renderer);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), BLOOM.strength, BLOOM.radius, BLOOM.threshold);
  const output = new OutputPass();
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(output);

  let width = 1;
  let height = 1;
  let held = false;
  let wantedMix = 0;
  let frame = 0;
  // 0 is the galaxy, 1 is the black hole.
  let depth = blackHole ? 1 : 0;
  let wantedDepth = depth;
  let last = performance.now();
  const pointer = new THREE.Vector2();
  const parallax = new THREE.Vector2();
  const home = new THREE.Vector3();
  const target = new THREE.Vector3();
  const core = new THREE.Vector3(0, -Math.sin(TILT), Math.cos(TILT)).multiplyScalar(CORE_DISTANCE);
  let flight: { start: number; from: THREE.Vector3; to: THREE.Vector3; look: THREE.Vector3; done: () => void } | null = null;

  function draw(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reducedMotion) {
      uniforms.uTime.value += dt;
      if (!held && !flight && !wantedDepth) galaxy.rotation.z -= SPIN * dt;
      hole.uniforms.uTime.value += dt;
    }
    const step = reducedMotion ? 1 : dt / HOLE_SECONDS;
    depth += Math.max(-step, Math.min(step, wantedDepth - depth));
    hole.uniforms.uOpen.value = ease(Math.max(0, (depth - 0.45) / 0.55));
    hole.mesh.visible = depth > 0.45;
    bloom.strength = THREE.MathUtils.lerp(BLOOM.strength, HOLE_GLOW, hole.uniforms.uOpen.value);
    uniforms.uMix.value += (wantedMix - uniforms.uMix.value) * (reducedMotion ? 1 : Math.min(1, dt * 8));

    if (flight) {
      const k = ease(Math.min(1, (now - flight.start) / 1200));
      camera.position.lerpVectors(flight.from, flight.to, k);
      camera.lookAt(target.copy(CENTER).lerp(flight.look, k));
      if (k === 1) flight.done();
    } else {
      if (!held) parallax.lerp(pointer, Math.min(1, dt * 2));
      camera.position.set(home.x + parallax.x * 7, home.y + parallax.y * 5, home.z);
      const k = ease(Math.min(1, depth / 0.8));
      camera.position.lerp(core, k);
      camera.lookAt(target.copy(CENTER).lerp(CORE, k));
    }
    composer.render();
  }

  function loop(now: number) {
    draw(now);
    frame = requestAnimationFrame(loop);
  }
  const redraw = () => reducedMotion && draw(performance.now());

  function resize() {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    const ratio = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    composer.setPixelRatio(ratio);
    composer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    hole.uniforms.uSize.value.set(width * ratio, height * ratio);
    // Big enough to ring the card in the middle of the view.
    hole.uniforms.uRadius.value = ratio * Math.max(0.24 * Math.min(width, height), Math.min(0.2 * height, 0.36 * width));
    const half = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    // Fit the tilted disc: narrow screens are limited by width, wide ones by height.
    const distance = Math.max(RADIUS / (half * camera.aspect), (RADIUS * Math.cos(TILT)) / half + RADIUS * Math.sin(TILT));
    home.set(0, -distance * Math.sin(TILT), distance * Math.cos(TILT));
    uniforms.uScale.value = distance * ratio * Math.max(0.55, Math.min(1.3, Math.min(width, height) / 800));
    redraw();
  }

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || reducedMotion) return;
    pointer.set((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
  };

  // The canvas itself changes size on phones when the menu gives way to the black hole.
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  window.addEventListener("pointermove", onPointer);
  resize();
  if (!reducedMotion) frame = requestAnimationFrame(loop);

  const point = new THREE.Vector3();

  return {
    setProgress(p) {
      uniforms.uProgress.value = reducedMotion ? 1 : p;
      redraw();
    },
    setActiveProject(id) {
      const index = projects.findIndex((p) => p.id === id);
      if (index >= 0) uniforms.uActive.value = index;
      wantedMix = index >= 0 ? 1 : 0;
      redraw();
    },
    setHeld(value) {
      held = value;
    },
    screenPositions() {
      const out = new Float32Array(count * 2);
      galaxy.updateMatrixWorld();
      camera.updateMatrixWorld();
      for (let i = 0; i < count; i++) {
        if (aT[i] > uniforms.uProgress.value) {
          out[i * 2] = out[i * 2 + 1] = NaN;
          continue;
        }
        point.fromArray(position, i * 3).applyMatrix4(galaxy.matrixWorld).project(camera);
        out[i * 2] = ((point.x + 1) / 2) * width;
        out[i * 2 + 1] = ((1 - point.y) / 2) * height;
      }
      return out;
    },
    screenPosition(starIndex) {
      galaxy.updateMatrixWorld();
      camera.updateMatrixWorld();
      point.fromArray(position, starIndex * 3).applyMatrix4(galaxy.matrixWorld).project(camera);
      return { x: ((point.x + 1) / 2) * width, y: ((1 - point.y) / 2) * height };
    },
    flyTo(starIndex) {
      if (reducedMotion) return Promise.resolve();
      galaxy.updateMatrixWorld();
      const look = new THREE.Vector3().fromArray(position, starIndex * 3).applyMatrix4(galaxy.matrixWorld);
      const to = look.clone().add(new THREE.Vector3(0, -Math.sin(TILT), Math.cos(TILT)).multiplyScalar(18));
      return new Promise((done) => {
        flight = { start: performance.now(), from: camera.position.clone(), to, look, done };
      });
    },
    setBlackHole(open) {
      wantedDepth = open ? 1 : 0;
      redraw();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      hole.dispose();
      window.removeEventListener("pointermove", onPointer);
      geometry.dispose();
      material.dispose();
      bloom.dispose();
      output.dispose();
      composer.dispose();
      renderer.dispose();
    },
  };
}
