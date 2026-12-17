import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// CRA serves files directly from public/. No /models/ folder is needed.
const PUBLIC = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
const MODEL_FILES = ['bald-eagle.glb', 'eagle.glb'];
const LOAD_LIMIT_MS = 2500;
export const EAGLE_DURATION = 3.65;
const smooth = (x) => {
  const t = THREE.MathUtils.clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
const blend = (a, b, p) => THREE.MathUtils.lerp(a, b, smooth(p));

function findClip(clips, names) {
  const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const name of names) {
    const exact = clips.find((clip) => normalize(clip.name) === normalize(name));
    if (exact) return exact;
  }
  for (const name of names) {
    const partial = clips.find((clip) => normalize(clip.name).includes(normalize(name)));
    if (partial) return partial;
  }
  return null;
}

async function loadEagle(signal) {
  const loader = new GLTFLoader();
  let lastError;
  for (const filename of MODEL_FILES) {
    if (signal.aborted) throw new Error('Eagle loading cancelled');
    try {
      const url = `${PUBLIC}/${filename}`;
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error(`${filename}: HTTP ${response.status}`);
      const bytes = await response.arrayBuffer();
      // CRA can return index.html for a nonexistent asset. Reject it explicitly.
      if (bytes.byteLength < 12 || new DataView(bytes).getUint32(0, true) !== 0x46546c67) {
        throw new Error(`${filename} is not a valid binary GLB`);
      }
      return await loader.parseAsync(bytes, THREE.LoaderUtils.extractUrlBase(url));
    } catch (error) {
      if (signal.aborted) throw error;
      lastError = error;
    }
  }
  throw lastError || new Error('No eagle GLB found in public/');
}

function disposeModel(model) {
  if (!model) return;
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();
  const skeletons = new Set();
  model.traverse((object) => {
    if (object.geometry) geometries.add(object.geometry);
    if (object.skeleton) skeletons.add(object.skeleton);
    if (object.material) {
      const list = Array.isArray(object.material) ? object.material : [object.material];
      list.forEach((material) => {
        materials.add(material);
        Object.values(material).forEach((value) => {
          if (value && value.isTexture) textures.add(value);
        });
      });
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
  skeletons.forEach((s) => s.dispose());
}

// Signature is unchanged: the existing React loader owns mounting and cleanup.
export function mountEagleScene(host, title, onDone, onFallback) {
  const aborter = new AbortController();
  let renderer, scene, camera, model, mixer, observer;
  let frame = 0, loadTimer = 0;
  let disposed = false, settled = false;
  let worldW = 10, worldH = 6.8, perchX = 0, perchY = 0;
  let modelScale = 1, restSpan = 2.1, idleHeight = 0.68;
  let root, idle, fly, glide;
  let start = 0, previous = 0, launched = false, gliding = false;

  function fail(error) {
    if (disposed || settled) return;
    settled = true;
    window.clearTimeout(loadTimer);
    aborter.abort();
    cancelAnimationFrame(frame);
    console.warn('[Tuzla eagle]', error);
    onFallback();
  }

  function resize() {
    if (!renderer || disposed || settled) return;
    const rect = host.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    worldW = worldH * width / height;
    camera.left = -worldW / 2;
    camera.right = worldW / 2;
    camera.top = worldH / 2;
    camera.bottom = -worldH / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    const text = title.getBoundingClientRect();
    // Talons rest on the upper edge of the wordmark, rather than floating.
    perchX = worldW * ((text.left + text.width * 0.55 - rect.left) / width - 0.5);
    perchY = worldH * (0.5 - (text.top - rect.top + text.height * 0.12) / height);
    modelScale = Math.min(worldW * 0.63 / restSpan, worldH * 0.56 / restSpan,
      worldH * 0.22 / idleHeight);
  }

  function render(now) {
    if (disposed || settled) return;
    try {
      const t = Math.min(EAGLE_DURATION, (now - start) / 1000);
      const dt = Math.min(0.05, Math.max(0, (now - previous) / 1000));
      previous = now;
      const travel = Math.min(worldW * 0.26, Math.max(0.35, worldW * 0.47 - restSpan * modelScale * 0.36));
      const lift = Math.max(0.35, Math.min(worldH * 0.15, worldH / 2 - perchY - idleHeight * modelScale - 0.2));
      let x = perchX, y = perchY, z = 0, yaw = 0.18, bank = 0, pitch = 0;
      let scale = modelScale;

      if (t < 0.65) {
        // Model's genuine Idle clip folds its wings and keeps its feet down.
        yaw = blend(0.22, -0.18, t / 0.65);
      } else {
        if (!launched) {
          launched = true;
          fly.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();
          idle.crossFadeTo(fly, 0.40, false);
        }
        if (t < 1.12) {
          const p = (t - 0.65) / 0.47;
          x -= blend(0, travel * 0.18, p);
          y += blend(0, lift * 0.45, p);
          yaw = blend(-0.18, -0.85, p);
          pitch = -0.10 * Math.sin(Math.PI * p);
        } else if (t < 1.95) {
          const p = (t - 1.12) / 0.83;
          x -= blend(travel * 0.18, travel, p);
          y += blend(lift * 0.45, lift, p);
          yaw = blend(-0.85, -1.25, p);
          bank = 0.14 * Math.sin(Math.PI * p);
        } else if (t < 2.38) {
          const p = (t - 1.95) / 0.43;
          x -= travel;
          y += lift + 0.10 * Math.sin(Math.PI * p);
          yaw = blend(-1.25, 1.12, p);
          bank = -0.18 * Math.sin(Math.PI * p);
        } else if (t < 3.05) {
          const p = (t - 2.38) / 0.67;
          x += blend(-travel, travel, p);
          y += lift + 0.12 * Math.sin(Math.PI * p);
          yaw = blend(1.12, 1.30, p);
          bank = -0.12 * Math.sin(Math.PI * p);
        } else {
          if (glide && !gliding) {
            gliding = true;
            glide.reset().setEffectiveWeight(1).play();
            fly.crossFadeTo(glide, 0.23, false);
          }
          const p = (t - 3.05) / (EAGLE_DURATION - 3.05);
          x += travel + blend(0, worldW * 0.72, p);
          y += lift + blend(0, worldH * 0.48, p);
          yaw = blend(1.30, 1.08, p);
          bank = -0.14 * Math.sin(Math.PI * p);
          z = -2 * p;
          scale *= blend(1, 0.60, p);
        }
      }
      root.position.set(x, y, z);
      root.rotation.set(pitch, yaw, bank);
      root.scale.setScalar(scale);
      mixer.update(dt);
      renderer.render(scene, camera);
      if (t >= EAGLE_DURATION) {
        settled = true;
        onDone(); // Existing LoadingScreen cleanup releases GPU before hero animation.
        return;
      }
      frame = requestAnimationFrame(render);
    } catch (error) { fail(error); }
  }

  function contextLost(event) {
    event.preventDefault();
    fail(new Error('WebGL context lost'));
  }

  async function init() {
    try {
      const gltf = await loadEagle(aborter.signal);
      if (disposed || settled) { disposeModel(gltf.scene); return; }
      model = gltf.scene;
      const clips = gltf.animations || [];
      console.info('[Tuzla eagle] GLB animation clips:', clips.map((clip) => clip.name));
      const idleClip = findClip(clips, ['Idle', 'Perch', 'Rest', 'Stand']);
      const flyClip = findClip(clips, ['Fly', 'Flight', 'Flap', 'Flying']);
      const glideClip = findClip(clips, ['Glide', 'Gliding']);
      if (!idleClip || !flyClip || idleClip === flyClip) {
        throw new Error('Animated eagle requires distinct Idle and Fly clips. See console clip list.');
      }
      // Measure the original wingspan before Idle folds the wings.
      model.updateMatrixWorld(true);
      const rest = new THREE.Box3().setFromObject(model, true);
      const restSize = rest.getSize(new THREE.Vector3());
      restSpan = Math.max(restSize.x, restSize.z, restSize.y, 0.001);
      mixer = new THREE.AnimationMixer(model);
      idle = mixer.clipAction(idleClip);
      fly = mixer.clipAction(flyClip);
      glide = glideClip && glideClip !== flyClip && glideClip !== idleClip
        ? mixer.clipAction(glideClip) : null;
      idle.reset().play();
      mixer.update(0);
      model.updateMatrixWorld(true);
      const resting = new THREE.Box3().setFromObject(model, true);
      if (resting.isEmpty()) throw new Error('Empty eagle model');
      idleHeight = Math.max(resting.max.y - resting.min.y, 0.001);
      const center = resting.getCenter(new THREE.Vector3());
      const anchor = new THREE.Group();
      // Separate anchor preserves GLB's original animation transforms.
      anchor.position.set(-center.x, -resting.min.y, -center.z);
      anchor.add(model);
      root = new THREE.Group();
      root.add(anchor);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      renderer.domElement.setAttribute('aria-hidden', 'true');
      host.appendChild(renderer.domElement);
      renderer.domElement.addEventListener('webglcontextlost', contextLost);
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-5, 5, 3.4, -3.4, 0.1, 100);
      camera.position.set(0, 0, 12);
      camera.lookAt(0, 0, 0);
      scene.add(new THREE.HemisphereLight(0xfff3e5, 0x514038, 1.65));
      const key = new THREE.DirectionalLight(0xffecd6, 2.35);
      key.position.set(-4, 6, 5); scene.add(key);
      const rim = new THREE.DirectionalLight(0xffcc8b, 1.65);
      rim.position.set(4, 3, -4); scene.add(rim);
      const fill = new THREE.DirectionalLight(0xe8f0ff, 0.55);
      fill.position.set(3, 1, 4); scene.add(fill);
      scene.add(root);
      resize();
      observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      if (observer) observer.observe(host);
      window.addEventListener('resize', resize);
      window.clearTimeout(loadTimer);
      start = previous = performance.now();
      render(start);
    } catch (error) { fail(error); }
  }

  loadTimer = window.setTimeout(() => fail(new Error('Eagle GLB load timed out')), LOAD_LIMIT_MS);
  void init();

  return () => {
    disposed = true;
    window.clearTimeout(loadTimer);
    aborter.abort();
    cancelAnimationFrame(frame);
    if (observer) observer.disconnect();
    window.removeEventListener('resize', resize);
    if (mixer && model) { mixer.stopAllAction(); mixer.uncacheRoot(model); }
    disposeModel(model);
    if (renderer) {
      renderer.domElement.removeEventListener('webglcontextlost', contextLost);
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}