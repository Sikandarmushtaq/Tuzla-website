import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import './TechnologyNetwork3D.css';
import { loadModel, normalizeTruck, normalizeWarehouse, wheelAnimator, lightweightDevice, disposeModels } from './logisticsModels';

const FEATURES = Object.freeze([
  { id: 'api', label: 'API', title: 'Connected systems', detail: 'Connect shipment information across your logistics workflows.' },
  { id: 'ai', label: 'AI', title: 'Predictive analytics', detail: 'Use planning insights to anticipate delays and optimize routes.' },
  { id: 'mobile', label: 'Mobile', title: 'On-the-go visibility', detail: 'Keep shipment updates accessible wherever your team works.' },
]);

function createNetwork(host, hotspots, activeRef, rawWarehouse, renderer, onReady, onFailure) {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-8, 8, 6, -6, .1, 100);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);
  const geometries = new Set(), materials = new Set();
  const geometry = g => { geometries.add(g); return g; };
  const material = (color, extra = {}) => { const m = new THREE.MeshStandardMaterial({color, roughness: .86, ...extra}); materials.add(m); return m; };
  try {
  const unitBox = geometry(new THREE.BoxGeometry(1,1,1));
  const palette = {
    ground: material(0xe9dac4), edge: material(0xc7ad90), road: material(0x514b46),
    line: material(0xeedcc2), copper: material(0xa34b29), gold: material(0xd9a34d),
    dock: material(0xc1ad95), dark: material(0x382821)
  };
  scene.add(new THREE.HemisphereLight(0xfff4e0,0x97806e,2.2));
  const sun = new THREE.DirectionalLight(0xffe8cb,2.05); sun.position.set(-5,12,7); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xffffff,.7); fill.position.set(8,5,-5); scene.add(fill);

  // All static cuboids of a given material are drawn as one instanced mesh.
  const batches = new Map();
  const dummy = new THREE.Object3D();
  function box(mat,x,y,z,w,h,d,rotation=0) {
    if (!batches.has(mat)) batches.set(mat,[]);
    dummy.position.set(x,y,z); dummy.rotation.set(0,rotation,0); dummy.scale.set(w,h,d); dummy.updateMatrix();
    batches.get(mat).push(dummy.matrix.clone());
  }
  const {ground,edge,road,line,gold,dock} = palette;
  box(edge,0,-.29,0,13,.32,11); box(ground,0,-.10,0,13,.18,11);
  // Loop road and dashed lanes. No textures or dynamic shadow maps.
  box(road,0,.015,4.35,12.2,.035,1.55); box(road,0,.015,-4.35,12.2,.035,1.55);
  box(road,-5.25,.015,0,1.55,.035,8.7); box(road,5.25,.015,0,1.55,.035,8.7);
  for(let x=-4.4;x<=4.4;x+=.8) { box(line,x,.042,4.35,.36,.012,.045); box(line,x,.042,-4.35,.36,.012,.045); }
  for(let z=-3.3;z<=3.3;z+=.75) { box(line,-5.25,.042,z,.045,.012,.32); box(line,5.25,.042,z,.045,.012,.32); }
  // Model includes the warehouse and its marked yard. Leave its perimeter clear.
  box(dock,0,.04,0,8.25,.07,6.8);
  // Fine parking bay markings beside the hub.
  // The imported warehouse already includes its own marked yard.
  batches.forEach((matrices,mat)=>{const mesh=new THREE.InstancedMesh(unitBox,mat,matrices.length);matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.instanceMatrix.needsUpdate=true;scene.add(mesh);});

  const warehouse = normalizeWarehouse(rawWarehouse, 8.1, 6.4);
  warehouse.position.set(0,.08,-.1);scene.add(warehouse);
  const buildingHeight = new THREE.Box3().setFromObject(warehouse).max.y;
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;
  const ctx=shadowCanvas.getContext('2d');
  let shadowTexture=null;
  if(ctx){const gradient=ctx.createRadialGradient(32,32,3,32,32,32);gradient.addColorStop(0,'rgba(28,19,13,.45)');gradient.addColorStop(.55,'rgba(28,19,13,.22)');gradient.addColorStop(1,'rgba(28,19,13,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64);shadowTexture=new THREE.CanvasTexture(shadowCanvas);}
  const shadowGeo=geometry(new THREE.PlaneGeometry(1,1));
  const shadowMat=new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,opacity:shadowTexture?1:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});materials.add(shadowMat);
  function contactShadow(w,d){const group=new THREE.Group();const mesh=new THREE.Mesh(shadowGeo,shadowMat);mesh.rotation.x=-Math.PI/2;mesh.scale.set(w,d,1);group.add(mesh);scene.add(group);return group;}
  const buildingShadow=contactShadow(8.0,6.7);buildingShadow.position.set(0,.078,-.1);
  const trucks = [];
  // Truck load is optional and must never invalidate the warehouse scene.
  function addVehicles(raw, count) {
    const vehicle = normalizeTruck(raw, 2.7);
    // Glass transmission requires an extra render pass; on a small vehicle a
    // tinted opaque window is a better performance trade-off.
    vehicle.traverse(node => {
      if (!node.isMesh) return;
      for (const mat of (Array.isArray(node.material) ? node.material : [node.material])) {
        if (mat && mat.transmission > 0) { mat.transmission = 0; mat.needsUpdate = true; }
      }
    });
    const copies = count > 1 ? [vehicle, vehicle.clone(true)] : [vehicle];
    copies.forEach(truck => {
      const spin = wheelAnimator(truck), shadow = contactShadow(3.1,.95);
      scene.add(truck); trucks.push({truck,spin,shadow});
    });
    sync();
  }
  // Three data stations: integration, prediction and mobile access.
  const nodes = [[-5.3,-3.7], [5.3,-3.7], [5.3,3.9]];
  const anchorHeight = Math.max(1.15,buildingHeight*.80);
  const routes = [], signals = [];
  const signalGeo = geometry(new THREE.SphereGeometry(.12,10,8));
  const stationGeo = geometry(new THREE.CylinderGeometry(.22,.28,.16,16));
  nodes.forEach(([x,z])=>{
    const path=new THREE.CatmullRomCurve3([new THREE.Vector3(0,buildingHeight+.10,-.1),new THREE.Vector3(x*.55,buildingHeight+.65,z*.55),new THREE.Vector3(x,anchorHeight,z)]);
    const routeMat=material(0xa34b29,{emissive:0x57250f,emissiveIntensity:.1});
    const tube=new THREE.Mesh(geometry(new THREE.TubeGeometry(path,24,.025,5,false)),routeMat);scene.add(tube);
    const station=new THREE.Mesh(stationGeo,routeMat);station.position.set(x,anchorHeight,z);scene.add(station);
    const signal=new THREE.Mesh(signalGeo,gold);scene.add(signal);
    routes.push({path,mat:routeMat});signals.push(signal);
  });
  // Smooth corners keep the small vehicles on the loop rather than cutting across the warehouse.
  const loop=new THREE.CurvePath();
  const point=(x,z)=>new THREE.Vector3(x,.039,z);
  const addLine=(a,b)=>loop.add(new THREE.LineCurve3(point(...a),point(...b)));
  const addBend=(a,b,c)=>loop.add(new THREE.QuadraticBezierCurve3(point(...a),point(...b),point(...c)));
  addLine([-4.0,4.35],[4.0,4.35]);addBend([4.0,4.35],[5.25,4.35],[5.25,3.1]);addLine([5.25,3.1],[5.25,-3.1]);addBend([5.25,-3.1],[5.25,-4.35],[4.0,-4.35]);addLine([4.0,-4.35],[-4.0,-4.35]);addBend([-4.0,-4.35],[-5.25,-4.35],[-5.25,-3.1]);addLine([-5.25,-3.1],[-5.25,3.1]);addBend([-5.25,3.1],[-5.25,4.35],[-4.0,4.35]);
  const pointer={x:0,y:0}, smooth={x:0,y:0};
  const target=new THREE.Vector3(0,.45,0);
  const p=new THREE.Vector3(), tangent=new THREE.Vector3(), projected=new THREE.Vector3();
  const loopLength=loop.getLength();
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,last=0,elapsed=0,visible=false,disposed=false,rendered=false,lastFeature=-1,viewWidth=1,viewHeight=1;
  const size=()=>{
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
    viewWidth=w;viewHeight=h;
    const pixelRatio=Math.min(window.devicePixelRatio||1,1.15,Math.sqrt(420000/(w*h)));
    renderer.setPixelRatio(pixelRatio);renderer.setSize(w,h,false);
    const aspect=w/h,halfHeight=Math.max(6.0,8.55/aspect);
    camera.left=-halfHeight*aspect;camera.right=halfHeight*aspect;camera.top=halfHeight;camera.bottom=-halfHeight;camera.updateProjectionMatrix();
  };
  function draw(dt) {
    elapsed+=dt;
    if(lastFeature!==activeRef.current){lastFeature=activeRef.current;routes.forEach((route,i)=>{route.mat.color.set(i===lastFeature?0xa34b29:0xbca78d);route.mat.emissiveIntensity=i===lastFeature ? .25 : 0;});}
    routes.forEach(({path},i)=>path.getPoint((elapsed*.28+i*.31)%1,signals[i].position));
    trucks.forEach(({truck,spin,shadow},i)=>{const t=(elapsed*.024+i*.5+.08)%1;loop.getPointAt(t,p);loop.getTangentAt(t,tangent);truck.position.copy(p);truck.rotation.y=Math.atan2(-tangent.z,tangent.x);spin(elapsed*.024*loopLength);shadow.position.set(p.x,.048,p.z);shadow.rotation.y=truck.rotation.y;});
    smooth.x+=(pointer.x-smooth.x)*Math.min(1,dt*5);smooth.y+=(pointer.y-smooth.y)*Math.min(1,dt*5);
    camera.position.set(11+smooth.x*1.05,12+smooth.y*.65,14-smooth.x*.75);camera.lookAt(target);
    camera.updateMatrixWorld();
    // Project true 3D node positions into accessible HTML buttons, without React frame updates.
    nodes.forEach(([x,z],i)=>{
      const button=hotspots[i];if(!button)return;
      projected.set(x,anchorHeight+.22,z).project(camera);
      const xPx=Math.max(49,Math.min(viewWidth-49,(projected.x*.5+.5)*viewWidth));
      const yPx=Math.max(20,Math.min(viewHeight-32,(-projected.y*.5+.5)*viewHeight));
      button.style.transform=`translate3d(${xPx}px,${yPx}px,0) translate(-50%,-50%)`;
    });
    renderer.render(scene,camera);
    if(!rendered){rendered=true;onReady();}
  }
  const allowed=()=>!disposed&&visible&&!document.hidden;
  const stop=()=>{cancelAnimationFrame(frame);frame=0;last=0;};
  function tick(now){frame=0;if(!allowed()||reduced.matches)return;try{if(!last||now-last>=32){const dt=last?Math.min((now-last)/1000,.065):0;last=now;draw(dt);}frame=requestAnimationFrame(tick);}catch(error){onFailure(error);}}
  function sync(){if(!allowed()){stop();return;}if(reduced.matches){stop();try{draw(0);}catch(error){onFailure(error);}return;}if(!frame)frame=requestAnimationFrame(tick);}
  function move(e){if(e.pointerType==='touch'||reduced.matches)return;const rect=host.getBoundingClientRect();pointer.x=(e.clientX-rect.left)/rect.width*2-1;pointer.y=(e.clientY-rect.top)/rect.height*2-1;}
  function leave(){pointer.x=0;pointer.y=0;}
  function resize(){if(disposed)return;size();if(allowed()){try{draw(0);}catch(error){onFailure(error);}}}
  function lost(e){e.preventDefault();stop();onFailure(new Error('WebGL context lost'));}
  host.addEventListener('pointermove',move);host.addEventListener('pointerleave',leave);
  renderer.domElement.addEventListener('webglcontextlost',lost);
  document.addEventListener('visibilitychange',sync);reduced.addEventListener?.('change',sync);
  const observer=typeof IntersectionObserver === "function" ? new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:0}) : null;observer?.observe(host);if(!observer){visible=true;sync();}
  const resizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;resizeObserver?.observe(host);window.addEventListener('resize',resize);size();
  return {addVehicles, refresh:sync, dispose:()=>{if(disposed)return;disposed=true;stop();observer?.disconnect();resizeObserver?.disconnect();window.removeEventListener('resize',resize);host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',sync);reduced.removeEventListener?.('change',sync);renderer.domElement.removeEventListener('webglcontextlost',lost);disposeModels(scene);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();}};
  } catch(error) {
    // Covers partial initialization failures, including unsupported model data.
    disposeModels(scene);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
    renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();throw error;
  }
}

export default memo(function TechnologyNetwork3D({ enabled = true }) {
  const stage = useRef(null), mount = useRef(null), activeRef = useRef(0), hotspots = useRef([]);
  const networkRef = useRef(null);
  const [active, setActive] = useState(0);
  const [state, setState] = useState('waiting');
  const [truckState, setTruckState] = useState('waiting');
  const feature = useMemo(() => FEATURES[active], [active]);
  const select = useCallback(index => {
    activeRef.current = index;
    setActive(index);
    networkRef.current?.refresh();
  }, []);
  useEffect(() => {
    if (!enabled || !stage.current || !mount.current) return undefined;
    setState('waiting'); setTruckState('waiting');
    let stopped = false, started = false, renderer = null, network = null, observer = null;
    const controller = new AbortController();
    const host = mount.current;
    const release = () => {
      controller.abort();
      if (network) { network.dispose(); network = null; networkRef.current = null; }
      if (renderer) { renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); renderer = null; }
    };
    const fail = error => {
      if (stopped) return;
      console.error('[Tuzla technology] Warehouse scene failed:', error);
      release();
      hotspots.current.forEach(el => el?.style.removeProperty('transform'));
      setState('failed');
    };
    async function initialize() {
      if (started || stopped) return;
      started = true; observer?.disconnect(); setState('loading');
      let rawWarehouse = null;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
        rawWarehouse = await loadModel(['warehouse-web.glb', 'warehouse.glb'], controller.signal, renderer);
        if (stopped || controller.signal.aborted) { disposeModels(rawWarehouse); return; }
        const sceneRenderer = renderer;
        renderer = null; // createNetwork owns this renderer from this point.
        network = createNetwork(host, hotspots.current, activeRef, rawWarehouse, sceneRenderer,
          () => { if (!stopped) setState('ready'); }, fail);
        networkRef.current = network;
        rawWarehouse = null; // ownership transferred to the scene
        setTruckState('loading');
        let rawTruck = null;
        try {
          const light = lightweightDevice();
          rawTruck = await loadModel(light ? ['truck-low.glb', 'truck-medium.glb'] : ['truck-medium.glb', 'truck-low.glb'], controller.signal, sceneRenderer);
          if (stopped || controller.signal.aborted || !network) { disposeModels(rawTruck); return; }
          network.addVehicles(rawTruck, light ? 1 : 2);
          rawTruck = null;
          if (!stopped && !controller.signal.aborted) setTruckState('ready');
        } catch (error) {
          if (rawTruck) disposeModels(rawTruck);
          if (!stopped && !controller.signal.aborted) {
            console.warn('[Tuzla technology] Truck unavailable; keeping actual GLB warehouse:', error);
            setTruckState('failed');
          }
        }
      } catch (error) {
        if (rawWarehouse) disposeModels(rawWarehouse);
        if (!stopped && !controller.signal.aborted) fail(error);
      }
    }
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) initialize(); }, { threshold: .05 });
      observer.observe(stage.current);
    } else { initialize(); }
    return () => { stopped = true; observer?.disconnect(); release(); };
  }, [enabled]);
  const ready = state === 'ready';
  return <figure className="tn-network" aria-label="Illustrative connected logistics network">
    <div className="tn-kicker"><span/> CONNECTED FREIGHT <span className="tn-index">01 — 03</span></div>
    <div ref={stage} className={`tn-stage${ready ? ' tn-live' : ''}`}>
      {!ready && <div className="tn-model-status" role="status"><span className="tn-status-mark"/><strong>{state === 'failed' ? '3D preview unavailable' : 'Connected logistics'}</strong><span>{state === 'failed' ? 'The warehouse model could not be displayed.' : 'Preparing the distribution hub'}</span></div>}
      <div ref={mount} className={`tn-canvas${ready ? ' is-ready' : ''}`} aria-hidden="true"/>
      <div className="tn-hotspots" role="group" aria-label="Explore network capabilities">
        {FEATURES.map((item,i)=><button type="button" key={item.id} ref={el=>{hotspots.current[i]=el;}} className={`tn-hotspot tn-hotspot-${i}`} aria-pressed={active===i} aria-label={`Explore ${item.label}`} onClick={()=>select(i)} onPointerEnter={e=>{if(e.pointerType==='mouse')select(i);}}><span aria-hidden="true" className="tn-hotspot-dot"/>{item.label}<span aria-hidden="true" className="tn-hotspot-arrow">↗</span></button>)}
      </div>
      <div className="tn-stage-caption">{ready && truckState === 'failed' ? 'DISTRIBUTION HUB / VEHICLES UNAVAILABLE' : 'DISTRIBUTION HUB / NETWORK CONCEPT'}</div>
    </div>
    <figcaption className="tn-detail" aria-live="polite"><span className="tn-detail-index">0{active+1} / 03</span><strong>{feature.title}</strong><span>{feature.detail}</span></figcaption>
  </figure>;
});