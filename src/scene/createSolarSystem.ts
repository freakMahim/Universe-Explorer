import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { celestialCatalog, planetData, type CatalogEntry, type PlanetData } from '../data/planetData.ts';
import { getOrbitPosition } from './orbit-math.ts';
import { easeCameraProgress } from './camera-motion.ts';
import { getMotionPolicy } from './motion-policy.ts';
import { getQualitySettings, type RenderQuality } from './quality.ts';

export interface SolarSystemController {
  setPaused(paused: boolean): void;
  setSpeed(speed: number): void;
  focusObject(id: string): void;
  resetCamera(): void;
  resize(width?: number, height?: number): void;
  dispose(): void;
}

export interface SolarSystemOptions {
  quality: RenderQuality;
  reducedMotion?: boolean;
  onSelect: (id: string) => void;
}

interface OrbitActor {
  anchor: THREE.Group;
  radius: number;
  phase: number;
  speed: number;
}

interface SpinActor {
  mesh: THREE.Mesh;
  speed: number;
}

interface MoonDefinition {
  id: string;
  distance: number;
  speed: number;
  phase: number;
}

interface CameraTransition {
  fromPosition: THREE.Vector3;
  toPosition: THREE.Vector3;
  fromTarget: THREE.Vector3;
  toTarget: THREE.Vector3;
  elapsed: number;
  duration: number;
}

const moonDefinitions: Record<string, MoonDefinition[]> = {
  earth: [{ id: 'moon', distance: 1.02, speed: 1.2, phase: 0.3 }],
  mars: [
    { id: 'phobos', distance: 0.78, speed: 2.3, phase: 0.6 },
    { id: 'deimos', distance: 1.08, speed: 1.1, phase: 2.1 },
  ],
  jupiter: [
    { id: 'io', distance: 1.95, speed: 0.9, phase: 0.4 },
    { id: 'europa', distance: 2.35, speed: 0.68, phase: 1.8 },
    { id: 'ganymede', distance: 2.85, speed: 0.48, phase: 3.2 },
    { id: 'callisto', distance: 3.45, speed: 0.31, phase: 4.6 },
  ],
  saturn: [
    { id: 'enceladus', distance: 1.9, speed: 0.82, phase: 0.9 },
    { id: 'titan', distance: 2.65, speed: 0.52, phase: 3.1 },
  ],
  uranus: [{ id: 'titania', distance: 1.8, speed: 0.62, phase: 2.5 }],
  neptune: [{ id: 'triton', distance: 1.8, speed: -0.54, phase: 5.1 }],
};

const entryById = new Map<string, CatalogEntry>(celestialCatalog.map((entry) => [entry.id, entry]));
const planetById = new Map<string, PlanetData>(planetData.map((planet) => [planet.id, planet]));

function colorHex(color: string): number {
  return Number.parseInt(color.replace('#', ''), 16);
}

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function makePlanetTexture(planet: PlanetData): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas drawing is unavailable for planet textures.');

  const base = planet.color;
  const detail = planet.secondaryColor;
  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const random = seededRandom(planet.id.length * 9001 + planet.diameterKm);

  if (planet.id === 'jupiter' || planet.id === 'saturn') {
    for (let y = 0; y < canvas.height; y += 7) {
      context.globalAlpha = random() * 0.4 + 0.08;
      context.fillStyle = y % 14 === 0 ? detail : '#f7ead0';
      context.fillRect(0, y, canvas.width, 2 + random() * 3);
    }
    if (planet.id === 'jupiter') {
      context.globalAlpha = 0.72;
      context.fillStyle = '#ae5b44';
      context.beginPath();
      context.ellipse(183, 79, 17, 7, -0.08, 0, Math.PI * 2);
      context.fill();
    }
  } else if (planet.id === 'earth') {
    for (let index = 0; index < 16; index += 1) {
      context.globalAlpha = 0.55 + random() * 0.3;
      context.fillStyle = index % 4 === 0 ? '#d7e4d8' : detail;
      context.beginPath();
      const x = random() * canvas.width;
      const y = random() * canvas.height;
      context.ellipse(x, y, 5 + random() * 24, 3 + random() * 12, random() * Math.PI, 0, Math.PI * 2);
      context.fill();
    }
  } else {
    for (let index = 0; index < 330; index += 1) {
      const alpha = random() * 0.28;
      const radius = 0.3 + random() * (planet.id === 'mercury' || planet.id === 'mars' ? 1.4 : 0.8);
      context.globalAlpha = alpha;
      context.fillStyle = index % 2 === 0 ? detail : '#fff0d5';
      context.beginPath();
      context.arc(random() * canvas.width, random() * canvas.height, radius, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  return texture;
}

export function createSolarSystem(canvas: HTMLCanvasElement, options: SolarSystemOptions): SolarSystemController {
  const settings = getQualitySettings(options.quality, window.devicePixelRatio || 1);
  const motion = getMotionPolicy(options.reducedMotion ?? false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#060b13');

  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 320);
  const initialCameraPosition = new THREE.Vector3(0, 34, 59);
  camera.position.copy(initialCameraPosition);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: options.quality === 'high',
    alpha: false,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(settings.pixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 0, 0);
  controls.enableDamping = motion.dampOrbitControls;
  controls.dampingFactor = 0.07;
  controls.minDistance = 4;
  controls.maxDistance = 105;
  controls.maxPolarAngle = Math.PI * 0.48;

  scene.add(new THREE.AmbientLight(0xa9c4e8, 0.72));
  scene.add(new THREE.HemisphereLight(0xb9d7ff, 0x101626, 0.52));
  const sunLight = new THREE.PointLight(0xffd39c, 1200, 170, 1.35);
  scene.add(sunLight);

  const ownedGeometries = new Set<THREE.BufferGeometry>();
  const ownedMaterials = new Set<THREE.Material>();
  const ownedTextures = new Set<THREE.Texture>();
  const addGeometry = <T extends THREE.BufferGeometry>(value: T) => (ownedGeometries.add(value), value);
  const addMaterial = <T extends THREE.Material>(value: T) => (ownedMaterials.add(value), value);
  const addTexture = <T extends THREE.Texture>(value: T) => (ownedTextures.add(value), value);
  const clickTargets: THREE.Object3D[] = [];
  const anchors = new Map<string, THREE.Object3D>();
  const orbitActors: OrbitActor[] = [];
  const spinActors: SpinActor[] = [];
  const moonActors: Array<{ pivot: THREE.Group; speed: number }> = [];

  // A bounded, deterministic starfield keeps startup and GPU memory predictable.
  const starPositions = new Float32Array(settings.starCount * 3);
  const starsRandom = seededRandom(202604);
  for (let index = 0; index < settings.starCount; index += 1) {
    const radius = 45 + starsRandom() * 120;
    const azimuth = starsRandom() * Math.PI * 2;
    const vertical = (starsRandom() * 2 - 1) * 78;
    starPositions[index * 3] = Math.cos(azimuth) * radius;
    starPositions[index * 3 + 1] = vertical;
    starPositions[index * 3 + 2] = Math.sin(azimuth) * radius;
  }
  const starsGeometry = addGeometry(new THREE.BufferGeometry());
  starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(starsGeometry, addMaterial(new THREE.PointsMaterial({ color: 0xc5d9f2, size: 0.12, transparent: true, opacity: 0.7, sizeAttenuation: true })));
  scene.add(stars);

  function makeSphere(entry: CatalogEntry, radius: number, parent: THREE.Object3D, material?: THREE.Material) {
    const segments = settings.sphereSegments;
    const mesh = new THREE.Mesh(
      addGeometry(new THREE.SphereGeometry(radius, segments, Math.max(10, Math.round(segments * 0.65)))),
      material ?? addMaterial(new THREE.MeshStandardMaterial({ color: colorHex(entry.color), roughness: 0.82, metalness: 0.02 })),
    );
    mesh.userData.objectId = entry.id;
    parent.add(mesh);
    clickTargets.push(mesh);
    return mesh;
  }

  const sunEntry = entryById.get('sun')!;
  const sunMesh = makeSphere(sunEntry, sunEntry.visualRadius, scene, addMaterial(new THREE.MeshBasicMaterial({ color: '#ffd48b' })));
  anchors.set('sun', sunMesh);
  const sunGlow = new THREE.Mesh(
    addGeometry(new THREE.SphereGeometry(2.75, settings.sphereSegments, 18)),
    addMaterial(new THREE.MeshBasicMaterial({ color: '#f2a95a', transparent: true, opacity: 0.12, side: THREE.BackSide, depthWrite: false })),
  );
  scene.add(sunGlow);
  const outerGlow = new THREE.Mesh(
    addGeometry(new THREE.SphereGeometry(3.15, settings.sphereSegments, 18)),
    addMaterial(new THREE.MeshBasicMaterial({ color: '#f2a95a', transparent: true, opacity: 0.035, side: THREE.BackSide, depthWrite: false })),
  );
  scene.add(outerGlow);
  const sunGlowMaterial = sunGlow.material as THREE.MeshBasicMaterial;
  const outerGlowMaterial = outerGlow.material as THREE.MeshBasicMaterial;

  function addOrbitGuide(radius: number, opacity = 0.25) {
    const guide = new THREE.Mesh(
      addGeometry(new THREE.RingGeometry(radius - 0.012, radius + 0.012, 120)),
      addMaterial(new THREE.MeshBasicMaterial({ color: '#536981', side: THREE.DoubleSide, transparent: true, opacity, depthWrite: false })),
    );
    guide.rotation.x = Math.PI / 2;
    guide.position.y = -0.02;
    scene.add(guide);
  }

  function addSmallOrbitGuide(parent: THREE.Object3D, radius: number) {
    const guide = new THREE.Mesh(
      addGeometry(new THREE.RingGeometry(radius - 0.008, radius + 0.008, 48)),
      addMaterial(new THREE.MeshBasicMaterial({ color: '#d5dbe1', side: THREE.DoubleSide, transparent: true, opacity: 0.34, depthWrite: false })),
    );
    guide.rotation.x = Math.PI / 2;
    parent.add(guide);
  }

  function addSaturnRings(parent: THREE.Object3D, radius: number, tint: string, subtle = false) {
    const ring = new THREE.Mesh(
      addGeometry(new THREE.RingGeometry(radius * 1.28, radius * (subtle ? 1.68 : 2.2), 72)),
      addMaterial(new THREE.MeshBasicMaterial({ color: colorHex(tint), side: THREE.DoubleSide, transparent: true, opacity: subtle ? 0.3 : 0.64, depthWrite: false })),
    );
    ring.rotation.x = Math.PI / 2 + (subtle ? 0.08 : 0.12);
    parent.add(ring);
  }

  function addMoon(parent: THREE.Object3D, definition: MoonDefinition, parentRadius: number) {
    const entry = entryById.get(definition.id);
    if (!entry) return;
    const pivot = new THREE.Group();
    pivot.rotation.y = definition.phase;
    parent.add(pivot);
    const orbitDistance = parentRadius + definition.distance;
    addSmallOrbitGuide(pivot, orbitDistance);
    const anchor = new THREE.Group();
    anchor.position.x = orbitDistance;
    pivot.add(anchor);
    const moon = makeSphere(entry, entry.visualRadius, anchor);
    moon.scale.set(1, 0.96, 1);
    anchors.set(entry.id, anchor);
    moonActors.push({ pivot, speed: definition.speed });
  }

  planetData.forEach((planet, index) => {
    addOrbitGuide(planet.orbitRadius);
    const anchor = new THREE.Group();
    const phase = index * 0.49;
    const initialPosition = getOrbitPosition(phase, planet.orbitRadius);
    anchor.position.set(initialPosition.x, 0, initialPosition.z);
    scene.add(anchor);
    const texture = addTexture(makePlanetTexture(planet));
    const material = addMaterial(new THREE.MeshStandardMaterial({ map: texture, color: '#ffffff', roughness: 0.94, metalness: 0.01 }));
    const mesh = makeSphere(planet, planet.visualRadius, anchor, material);
    anchors.set(planet.id, anchor);
    orbitActors.push({ anchor, radius: planet.orbitRadius, phase, speed: planet.orbitSpeed });
    spinActors.push({ mesh, speed: Math.sign(planet.rotationPeriodHours) * 0.42 / Math.sqrt(Math.abs(planet.rotationPeriodHours)) });
    if (planet.hasRings) addSaturnRings(anchor, planet.visualRadius, '#dbc89d');
    if (planet.id === 'uranus') addSaturnRings(anchor, planet.visualRadius, '#b3dfe1', true);
    for (const definition of moonDefinitions[planet.id] ?? []) addMoon(anchor, definition, planet.visualRadius);
  });

  function addDwarfPlanet(id: string, orbitRadius: number, orbitSpeed: number, phase: number) {
    const entry = entryById.get(id);
    if (!entry) return;
    addOrbitGuide(orbitRadius, 0.16);
    const anchor = new THREE.Group();
    const initialPosition = getOrbitPosition(phase, orbitRadius);
    anchor.position.set(initialPosition.x, 0, initialPosition.z);
    scene.add(anchor);
    const mesh = makeSphere(entry, entry.visualRadius, anchor);
    anchors.set(id, anchor);
    orbitActors.push({ anchor, radius: orbitRadius, phase, speed: orbitSpeed });
    spinActors.push({ mesh, speed: 0.08 });
  }
  addDwarfPlanet('pluto', 32.3, 0.062, 0.7);

  // The asteroid belt is a point cloud, rather than thousands of individual meshes.
  const asteroidCount = options.quality === 'low' ? 260 : 860;
  const asteroidPositions = new Float32Array(asteroidCount * 3);
  const asteroidRandom = seededRandom(70123);
  for (let index = 0; index < asteroidCount; index += 1) {
    const angle = asteroidRandom() * Math.PI * 2;
    const radius = 11.7 + asteroidRandom() * 1.6;
    asteroidPositions[index * 3] = Math.cos(angle) * radius;
    asteroidPositions[index * 3 + 1] = (asteroidRandom() - 0.5) * 0.42;
    asteroidPositions[index * 3 + 2] = Math.sin(angle) * radius;
  }
  const beltGeometry = addGeometry(new THREE.BufferGeometry());
  beltGeometry.setAttribute('position', new THREE.BufferAttribute(asteroidPositions, 3));
  scene.add(new THREE.Points(beltGeometry, addMaterial(new THREE.PointsMaterial({ color: '#aa9077', size: 0.07, transparent: true, opacity: 0.78, sizeAttenuation: true }))));
  const beltEntry = entryById.get('asteroid-belt')!;
  const beltAnchor = new THREE.Group();
  beltAnchor.position.set(12.5, 0, 0);
  scene.add(beltAnchor);
  const beltHit = new THREE.Mesh(
    addGeometry(new THREE.SphereGeometry(0.72, 12, 8)),
    addMaterial(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })),
  );
  beltHit.userData.objectId = beltEntry.id;
  beltAnchor.add(beltHit);
  clickTargets.push(beltHit);
  anchors.set('asteroid-belt', beltAnchor);

  // Halley's Comet is a stylized educational marker on an illustrative outer orbit.
  const cometEntry = entryById.get('halley')!;
  const cometAnchor = new THREE.Group();
  const cometPhase = 1.3;
  const cometPosition = getOrbitPosition(cometPhase, 34.8);
  cometAnchor.position.set(cometPosition.x, 0.16, cometPosition.z);
  scene.add(cometAnchor);
  const cometMesh = makeSphere(cometEntry, cometEntry.visualRadius, cometAnchor, addMaterial(new THREE.MeshBasicMaterial({ color: '#bcebf3' })));
  anchors.set('halley', cometAnchor);
  const tail = new THREE.Mesh(
    addGeometry(new THREE.ConeGeometry(0.22, 2.6, 9, 1, true)),
    addMaterial(new THREE.MeshBasicMaterial({ color: '#79c9da', transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })),
  );
  tail.rotation.z = -Math.PI / 2;
  tail.position.x = 1.25;
  cometAnchor.add(tail);
  orbitActors.push({ anchor: cometAnchor, radius: 34.8, phase: cometPhase, speed: 0.045 });
  spinActors.push({ mesh: cometMesh, speed: 0.22 });
  addOrbitGuide(34.8, 0.1);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const pointerStart = new THREE.Vector2();
  let pointerDown = false;
  let paused = false;
  let speed = 1;
  let lastTime = performance.now();
  let frameId = 0;
  let disposed = false;
  let cameraTransition: CameraTransition | null = null;

  const beginCameraTransition = (target: THREE.Vector3, position: THREE.Vector3) => {
    if (!motion.animateCamera) {
      camera.position.copy(position);
      controls.target.copy(target);
      cameraTransition = null;
      controls.update();
      renderer.render(scene, camera);
      return;
    }
    cameraTransition = {
      fromPosition: camera.position.clone(),
      toPosition: position.clone(),
      fromTarget: controls.target.clone(),
      toTarget: target.clone(),
      elapsed: 0,
      duration: 0.82,
    };
  };
  const cancelCameraTransition = () => { cameraTransition = null; };
  controls.addEventListener('start', cancelCameraTransition);
  const renderOnControlChange = () => {
    if (!motion.renderContinuously && !disposed) renderer.render(scene, camera);
  };
  controls.addEventListener('change', renderOnControlChange);

  const onPointerDown = (event: PointerEvent) => {
    pointerStart.set(event.clientX, event.clientY);
    pointerDown = true;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!pointerDown) return;
    pointerDown = false;
    if (Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 5) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(clickTargets, false)[0];
    const id = hit?.object.userData.objectId;
    if (typeof id === 'string') options.onSelect(id);
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  const animate = (now: number) => {
    frameId = 0;
    if (disposed) return;
    const delta = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (motion.animateObjects && !paused) {
      for (const actor of orbitActors) {
        actor.phase += delta * actor.speed * 0.32 * speed;
        const position = getOrbitPosition(actor.phase, actor.radius);
        actor.anchor.position.set(position.x, actor.anchor.position.y, position.z);
      }
      for (const actor of spinActors) actor.mesh.rotation.y += delta * actor.speed * speed;
      for (const moon of moonActors) moon.pivot.rotation.y += delta * moon.speed * speed;
      stars.rotation.y += delta * 0.001;
    }
    if (motion.animateAmbient) {
      const pulse = 1 + Math.sin(now * 0.0012) * 0.018;
      sunGlow.scale.setScalar(pulse);
      outerGlow.scale.setScalar(1 + Math.sin(now * 0.0012 + 0.7) * 0.012);
      sunGlowMaterial.opacity = 0.12 + (pulse - 1) * 0.45;
      outerGlowMaterial.opacity = 0.035 + Math.sin(now * 0.0012 + 0.7) * 0.003;
    }
    if (motion.animateCamera && cameraTransition) {
      cameraTransition.elapsed = Math.min(cameraTransition.duration, cameraTransition.elapsed + delta);
      const progress = cameraTransition.elapsed / cameraTransition.duration;
      const eased = easeCameraProgress(progress);
      camera.position.lerpVectors(cameraTransition.fromPosition, cameraTransition.toPosition, eased);
      controls.target.lerpVectors(cameraTransition.fromTarget, cameraTransition.toTarget, eased);
      if (progress >= 1) cameraTransition = null;
    }
    controls.update();
    renderer.render(scene, camera);
    if (motion.renderContinuously) frameId = window.requestAnimationFrame(animate);
  };

  function resize(width = canvas.clientWidth, height = canvas.clientHeight) {
    const safeWidth = Math.max(1, width);
    const safeHeight = Math.max(1, height);
    camera.aspect = safeWidth / safeHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(safeWidth, safeHeight, false);
    if (!motion.renderContinuously) renderer.render(scene, camera);
  }

  resize();
  frameId = window.requestAnimationFrame(animate);

  return {
    setPaused(value) { paused = value; lastTime = performance.now(); },
    setSpeed(value) { speed = Math.min(4, Math.max(0.25, value)); },
    focusObject(id) {
      const anchor = anchors.get(id);
      if (!anchor) return;
      scene.updateMatrixWorld(true);
      const position = anchor.getWorldPosition(new THREE.Vector3());
      const direction = camera.position.clone().sub(controls.target).normalize();
      if (direction.lengthSq() === 0) direction.set(1, 0.45, 1).normalize();
      const entry = entryById.get(id);
      const distance = Math.max(2.6, (entry?.visualRadius ?? 0.5) * 5.5);
      const nextPosition = position.clone().add(direction.multiplyScalar(distance));
      beginCameraTransition(position, nextPosition);
    },
    resetCamera() {
      beginCameraTransition(new THREE.Vector3(0, 0, 0), initialCameraPosition);
    },
    resize,
    dispose() {
      if (disposed) return;
      disposed = true;
      window.cancelAnimationFrame(frameId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      controls.removeEventListener('start', cancelCameraTransition);
      controls.removeEventListener('change', renderOnControlChange);
      controls.dispose();
      for (const geometry of ownedGeometries) geometry.dispose();
      for (const material of ownedMaterials) material.dispose();
      for (const texture of ownedTextures) texture.dispose();
      renderer.dispose();
    },
  };
}
