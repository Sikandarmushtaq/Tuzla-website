import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export function lightweightDevice() {
  return window.matchMedia('(max-width: 900px)').matches ||
    navigator.connection?.saveData === true ||
    (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4) ||
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4);
}

// Public files work in CRA at the domain root or a configured PUBLIC_URL.
const assetURL = name => `${(process.env.PUBLIC_URL || '').replace(/\/$/, '')}/${name}`;
export function disposeModels(...roots) {
  const geometries = new Set(), materials = new Set(), textures = new Set();
  roots.filter(Boolean).forEach(root => root.traverse(node => {
    if (node.geometry) geometries.add(node.geometry);
    if (node.material) (Array.isArray(node.material) ? node.material : [node.material]).forEach(m => materials.add(m));
    if (node.skeleton?.boneTexture) textures.add(node.skeleton.boneTexture);
  }));
  materials.forEach(m => { Object.values(m).forEach(v => { if (v?.isTexture) textures.add(v); }); m.dispose(); });
  geometries.forEach(g => g.dispose()); textures.forEach(t => t.dispose());
}

// Validate decoder responses before Three.js assembles its worker source.
// CRA may return index.html with HTTP 200 for an absent public file.
function withDeadline(task, signal, ms, label) {
  return new Promise((resolve, reject) => {
    let done = false;
    let timer;
    const finish = (fn, value) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
      fn(value);
    };
    const abort = () => finish(reject, new DOMException('Cancelled', 'AbortError'));
    timer = setTimeout(() => finish(reject, new Error(`${label}: timed out after ${ms / 1000}s`)), ms);
    signal?.addEventListener('abort', abort, { once: true });
    if (signal?.aborted) abort();
    Promise.resolve(task).then(value => finish(resolve, value), error => finish(reject, error));
  });
}

async function getBytes(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.arrayBuffer();
}

async function verifyDecoder(url, kind, signal) {
  const bytes = await getBytes(url, signal);
  const prefix = new TextDecoder().decode(bytes.slice(0, 512)).trimStart();
  if (kind === 'wasm') {
    if (bytes.byteLength < 8 || new DataView(bytes).getUint32(0, true) !== 0x6d736100) {
      throw new Error(`${url}: expected WASM binary, received ${prefix.slice(0, 60)}`);
    }
  } else if (bytes.byteLength < 1024 || /^(?:<!doctype|<html|<head|<body)/i.test(prefix)) {
    throw new Error(`${url}: decoder JavaScript missing or HTML returned. Run the decoder setup commands.`);
  }
}

function inspectGLB(buffer, file) {
  if (buffer.byteLength < 20) throw new Error(`${file}: truncated or non-GLB response`);
  const header = new DataView(buffer);
  if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2 ||
      header.getUint32(8, true) !== buffer.byteLength || header.getUint32(16, true) !== 0x4e4f534a ||
      header.getUint32(12, true) > buffer.byteLength - 20) {
    throw new Error(`${file}: expected valid GLB v2. Check public filename; CRA can return HTML for missing assets.`);
  }
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, header.getUint32(12, true))));
  return new Set([...(json.extensionsUsed || []), ...(json.extensionsRequired || [])]);
}

export async function loadModel(files, signal, renderer) {
  let lastError;
  for (const file of files) {
    if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
    const local = new AbortController();
    const forwardAbort = () => local.abort();
    signal?.addEventListener('abort', forwardAbort, { once: true });
    if (signal?.aborted) local.abort();
    let ktx2, draco, expired = false;
    try {
      const url = assetURL(file);
      const buffer = await withDeadline(getBytes(url, local.signal), local.signal, 20000, file);
      const extensions = inspectGLB(buffer, file);
      const loader = new GLTFLoader();
      if (extensions.has('EXT_meshopt_compression')) {
        await withDeadline(MeshoptDecoder.ready, local.signal, 10000, 'Meshopt');
        loader.setMeshoptDecoder(MeshoptDecoder);
      }
      if (extensions.has('KHR_texture_basisu')) {
        if (!renderer) throw new Error(`${file}: KTX2 needs a live WebGL renderer`);
        const base = assetURL('decoders/basis/');
        await withDeadline(Promise.all([
          verifyDecoder(`${base}basis_transcoder.js`, 'js', local.signal),
          verifyDecoder(`${base}basis_transcoder.wasm`, 'wasm', local.signal),
        ]), local.signal, 10000, 'KTX2 decoder files');
        ktx2 = new KTX2Loader().setTranscoderPath(base).setWorkerLimit(1).detectSupport(renderer);
        loader.setKTX2Loader(ktx2);
      }
      if (extensions.has('KHR_draco_mesh_compression')) {
        const base = assetURL('decoders/draco/');
        await withDeadline(Promise.all([
          verifyDecoder(`${base}draco_wasm_wrapper.js`, 'js', local.signal),
          verifyDecoder(`${base}draco_decoder.wasm`, 'wasm', local.signal),
        ]), local.signal, 10000, 'Draco decoder files');
        draco = new DRACOLoader().setDecoderPath(base).setWorkerLimit(1);
        loader.setDRACOLoader(draco);
      }
      const task = loader.parseAsync(buffer, url.slice(0, url.lastIndexOf('/') + 1)).then(gltf => {
        if (expired || local.signal.aborted) {
          disposeModels(gltf.scene);
          throw new DOMException('Cancelled', 'AbortError');
        }
        return gltf;
      });
      const gltf = await withDeadline(task, local.signal, 25000, `${file} decoding`);
      console.info('[Tuzla model] Loaded', file, [...extensions]);
      return gltf.scene;
    } catch (error) {
      expired = true;
      local.abort();
      if (signal?.aborted) throw error;
      lastError = error;
      console.warn('[Tuzla model] Failed', file, error.message);
      // Missing shared decoders will also break all other truck LODs.
      if (/decoder JavaScript missing|expected WASM binary|decoder files.*timed out/i.test(error.message)) break;
    } finally {
      signal?.removeEventListener('abort', forwardAbort);
      ktx2?.dispose();
      draco?.dispose();
    }
  }
  throw lastError || new Error('No GLB model available');
}

function wheelNode(root, name) {
  let found = null;
  root.traverse(node => { if (!found && node.name.toLowerCase() === name.toLowerCase()) found = node; });
  return found;
}

// Normalize imported coordinates instead of assuming model dimensions or origin.
// Tevy lists wheel_FL and wheel_RL as moving parts; infer the tractor heading.
// If an exported variant strips those names, its documented long Z axis is used.
export function normalizeTruck(raw, length, correction = 0) {
  const pivot = new THREE.Group(), orient = new THREE.Group();
  pivot.add(orient); orient.add(raw); raw.updateWorldMatrix(true, true);
  const front = wheelNode(raw, 'wheel_FL'), rear = wheelNode(raw, 'wheel_RL') || wheelNode(raw, 'wheel_ML');
  const direction = new THREE.Vector3(0, 0, 1);
  if (front && rear) direction.copy(front.getWorldPosition(new THREE.Vector3())).sub(rear.getWorldPosition(new THREE.Vector3()));
  const b0 = new THREE.Box3().setFromObject(raw), s0 = b0.getSize(new THREE.Vector3());
  if ((!front || !rear) && s0.x > s0.z) direction.set(1, 0, 0);
  orient.rotation.y = Math.atan2(direction.z, direction.x) + correction;
  pivot.updateWorldMatrix(true, true);
  let bounds = new THREE.Box3().setFromObject(orient);
  const size = bounds.getSize(new THREE.Vector3());
  if (!Number.isFinite(size.x) || size.x <= 0 || size.y <= 0) throw new Error('Invalid truck bounds');
  orient.scale.setScalar(length / Math.max(size.x, size.z));
  pivot.updateWorldMatrix(true, true);
  bounds = new THREE.Box3().setFromObject(orient);
  const center = bounds.getCenter(new THREE.Vector3());
  orient.position.set(-center.x, -bounds.min.y, -center.z);
  pivot.updateWorldMatrix(true, true);
  raw.traverse(node => { if (node.isMesh) { node.castShadow = true; node.receiveShadow = true; } });
  return pivot;
}

export function normalizeWarehouse(raw, maxWidth, maxDepth, correction = 0) {
  const pivot = new THREE.Group(), orient = new THREE.Group();
  pivot.add(orient); orient.add(raw);
  const initial = new THREE.Box3().setFromObject(raw).getSize(new THREE.Vector3());
  orient.rotation.y = (initial.z > initial.x ? Math.PI / 2 : 0) + correction;
  pivot.updateWorldMatrix(true, true);
  const size = new THREE.Box3().setFromObject(orient).getSize(new THREE.Vector3());
  if (!(size.x > 0 && size.y > 0 && size.z > 0)) throw new Error('Invalid warehouse bounds');
  orient.scale.setScalar(Math.min(maxWidth / size.x, maxDepth / size.z));
  pivot.updateWorldMatrix(true, true);
  const bounds = new THREE.Box3().setFromObject(orient), center = bounds.getCenter(new THREE.Vector3());
  orient.position.set(-center.x, -bounds.min.y, -center.z);
  pivot.updateWorldMatrix(true, true);
  return pivot;
}

// Named wheel pivots rotate around their local axle, derived from the model's
// normalized +X heading. If a LOD has no independent wheels, skip wheel spin.
export function wheelAnimator(pivot) {
  pivot.updateWorldMatrix(true, true);
  const wheels = [];
  pivot.traverse(node => {
    if (!/^(?:trailer_)?wheel_(?:[fmr][lr]|[1-3][lr])$/i.test(node.name)) return;
    const size = new THREE.Box3().setFromObject(node).getSize(new THREE.Vector3());
    if (!(size.y > .001 && size.y < 5)) return;
    const axis = new THREE.Vector3(0, 0, 1).applyQuaternion(node.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize();
    wheels.push({ node, base: node.quaternion.clone(), axis, radius: size.y / 2 });
  });
  const rotation = new THREE.Quaternion();
  return distance => wheels.forEach(({node, base, axis, radius}) => {
    rotation.setFromAxisAngle(axis, -(distance / radius) % (Math.PI * 2));
    node.quaternion.copy(base).multiply(rotation);
  });
}