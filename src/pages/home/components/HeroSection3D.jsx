import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import './HeroSection3D.css';

// Procedural 3D scene. No video, GLB, CDN, or extra model assets required.
function HeroSection3D({ ready = true, onSceneReady }) {
  const mount = useRef(null);
  const view = useRef(null);
  const [feedback, setFeedback] = useState('');
  // Stable settings: form changes never recreate the WebGL scene.
  const config = useMemo(() => ({
    speed: 6.8, maxPixels: 1100000, desktopDpr: 1.2, mobileDpr: 1,
    camera: [12, 4.5, 18], target: [-.8, 1.6, 1.1],
  }), []);
  const [unavailable, setUnavailable] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded || unavailable) onSceneReady?.();
  }, [loaded, unavailable, onSceneReady]);

  useEffect(() => {
    if (!ready || !mount.current) return;
    const host = mount.current;
    setLoaded(false);
    setUnavailable(false);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch (_) { setUnavailable(true); return; }
    const scene = new THREE.Scene();
    let environment;
    let cleanup = null;
    let brandImage = null;
    let applyBrandImage = null;
    try {
    scene.background = new THREE.Color('#d9c5a9');
    scene.fog = new THREE.FogExp2('#d9c5a9', .016);
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 180);
    camera.position.set(...config.camera);
    camera.lookAt(...config.target);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // The tractor stays in the same world-space position; cache its shadow.
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    environment = pmrem.fromScene(room, .045);
    scene.environment = environment.texture;
    room.dispose?.();
    pmrem.dispose();
    const mat = (color, metalness = 0, roughness = .75) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const silver = mat('#b9bdc1', .75, .26), chrome = mat('#cfd4d8', .9, .17);
    const black = mat('#20201e', .12, .82), rubber = mat('#171614', 0, .95);
    const glass = mat('#172c3b', .18, .18), blue = mat('#21587a', .42, .35);
    const gold = mat('#b67b38', .2, .55), red = mat('#8d3023');
    const roadMat = mat('#42403c'), dirt = mat('#a68b66'), lightDirt = mat('#c3a580');
    const paint = mat('#e8d8ba'), yellow = mat('#d3a34a');
    const headlight = new THREE.MeshStandardMaterial({color:'#fff3d8',emissive:'#fff0cb',emissiveIntensity:1.1});
    const tailLight = new THREE.MeshStandardMaterial({color:'#da482f',emissive:'#bd2510',emissiveIntensity:.6});
    function box(parent, w, h, d, x, y, z, material) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
      mesh.position.set(x,y,z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
    }
    function cylinder(parent, r, depth, x, y, z, material, segments=24) {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r,r,depth,segments),material);
      mesh.rotation.x = Math.PI/2; mesh.position.set(x,y,z); mesh.castShadow=true; parent.add(mesh); return mesh;
    }
    scene.add(new THREE.HemisphereLight('#f9ebd5','#5e4c3b',1.15));
    const sun = new THREE.DirectionalLight('#ffe3b7',3.0);
    sun.position.set(-5,9,6); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024);
    Object.assign(sun.shadow.camera,{left:-16,right:16,top:12,bottom:-12,near:.5,far:42});
    sun.shadow.normalBias=.035; sun.shadow.bias=-.0001; scene.add(sun);
    const fill = new THREE.DirectionalLight('#d5e4f1',1.2); fill.position.set(-6,4,-9);scene.add(fill);

    // Batch meshes of the same material into one draw call. All shapes have
    // position/normal/uv; convert indexed shapes for consistent merging.
    function batch(parent, meshes) {
      parent.updateMatrixWorld(true);
      const inverse = parent.matrixWorld.clone().invert();
      const groups = new Map();
      for (const mesh of meshes) {
        const key = `${mesh.material.uuid}:${mesh.castShadow}:${mesh.receiveShadow}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(mesh);
      }
      const transform = new THREE.Matrix4();
      for (const items of groups.values()) {
        if (items.length < 2) continue;
        const parts = items.map(mesh => {
          const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
          return geometry.applyMatrix4(transform.multiplyMatrices(inverse, mesh.matrixWorld));
        });
        const merged = mergeGeometries(parts, false);
        parts.forEach(geometry => geometry.dispose());
        if (!merged) continue;
        const mesh = new THREE.Mesh(merged, items[0].material);
        mesh.castShadow = items[0].castShadow;
        mesh.receiveShadow = items[0].receiveShadow;
        for (const item of items) { item.removeFromParent(); item.geometry.dispose(); }
        parent.add(mesh);
      }
    }
    function buildStrip(groups, length) {
      const strip = new THREE.Group();
      scene.add(strip);
      const meshes = [];
      for (const group of groups) {
        strip.attach(group);
        group.traverse(obj => { if (obj.isMesh) { obj.castShadow = false; meshes.push(obj); } });
      }
      batch(strip, meshes);
      // The copied strip shares merged geometries and materials (no duplication).
      const next = strip.clone(true);
      scene.add(next);
      next.position.x = length;
      return { strip, next, length };
    }

    // Repeatable procedural asphalt grain; no network textures.
    function grain(baseColor, spread, repeatX, repeatY) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 256;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      const data = ctx.createImageData(256, 256);
      let seed = 9137;
      const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      for (let i = 0; i < data.data.length; i += 4) {
        const noise = (rng() - .5) * spread;
        for (let j = 0; j < 3; j++) data.data[i+j] = Math.max(0, Math.min(255, baseColor[j] + noise));
        data.data[i+3] = 255;
      }
      ctx.putImageData(data,0,0);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(repeatX, repeatY);
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      return texture;
    }
    const asphalt = grain([72,70,67], 64, 55, 3);
    if (asphalt) { roadMat.color.set('#ffffff'); roadMat.map = asphalt; }
    const terrain = grain([166,143,111], 44, 45, 28);
    if (terrain) { dirt.color.set('#ffffff'); dirt.map = terrain; }
    const ground=box(scene,180,.3,110,0,-.42,0,dirt); ground.castShadow=false;
    const shoulder=box(scene,180,.15,12,0,-.17,0,lightDirt); shoulder.castShadow=false;
    const road=box(scene,180,.12,7.4,0,-.06,0,roadMat); road.castShadow=false;
    const roadDetails = new THREE.Group(); scene.add(roadDetails);
    const moving=[];
    for(let i=0;i<30;i++){
      const g=new THREE.Group();g.position.x=-75+i*5;roadDetails.add(g);moving.push(g);
      box(g,2.5,.012,.075,0,.014,0,paint).castShadow=false;
      box(g,5.04,.012,.075,0,.014,3.45,yellow).castShadow=false;
      box(g,5.04,.012,.075,0,.014,-3.45,paint).castShadow=false;
      if(i%2===0){
        box(g,.085,.6,.085,0,.3,-4.6,chrome);
        box(g,5.05,.12,.12,0,.54,-4.6,chrome);
      }
    }
    // Desert landscape: deterministic positions and varied silhouettes.
    const shrubMat=mat('#777650'), shrubLight=mat('#9b9768'), rockMat=mat('#a68b72'), signMat=mat('#555b43');
    const scenery=[];
    for(let i=0;i<34;i++){
      const g=new THREE.Group();g.position.x=-85+i*5;scene.add(g);scenery.push(g);
      const side=i%3===0?1:-1, z=side*(7+((i*7)%8)*.8);
      const r=.35+(i%4)*.11;
      const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),rockMat);
      rock.position.set(0,r*.5,z);rock.scale.set(1.8,.75,1.2);rock.rotation.y=i;rock.castShadow=true;g.add(rock);
      for(let j=0;j<3;j++){
        const shrub=new THREE.Mesh(new THREE.IcosahedronGeometry(r*.7,1),j%2?shrubLight:shrubMat);
        shrub.scale.set(.9,.7,1);shrub.position.set(1+j*.42,r*.5,z+.4+j*.15);shrub.castShadow=true;g.add(shrub);
      }
      if(i%5===0){
        box(g,.14,1.5,.14,-1,.75,z+side*2,black);
        const sign=box(g,1.4,.72,.08,-1,1.8,z+side*2,signMat);
        sign.rotation.y=Math.PI/2;
      }
    }
    const roadStrip = buildStrip(moving,150);
    const sceneryStrip = buildStrip(scenery,170);
    // Smooth distant ridgeline instead of polygonal toy hills.
    const hills=mat('#a48f76');
    const hillMeshes = [];
    for(let i=0;i<14;i++){
      const h=new THREE.Mesh(new THREE.SphereGeometry(1,24,12),hills);
      h.position.set(-78+i*12,-3,-37-(i%3)*8);
      h.scale.set(13+(i%4)*3,5+(i%5)*1.15,10);scene.add(h);hillMeshes.push(h);
    }

    batch(scene, hillMeshes);
    const truck=new THREE.Group();truck.position.z=1.65;scene.add(truck);
    // American sleeper tractor; front points along +X.
    box(truck,4.8,.35,1.85,2.1,.74,0,black);
    // Sculpted sleeper and aerodynamic long-nose cab, extruded across width.
    function sculpt(points, depth, bevel, material) {
      const shape = new THREE.Shape();
      shape.moveTo(points[0][0],points[0][1]);
      points.slice(1).forEach(p => shape.lineTo(p[0],p[1]));
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled:true,
        bevelSize:bevel, bevelThickness:bevel, bevelSegments:5, steps:1, curveSegments:20 });
      geo.translate(0,0,-depth/2);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo,material);mesh.castShadow=true;mesh.receiveShadow=true;truck.add(mesh);return mesh;
    }
    sculpt([[.65,1.02],[.65,2.55],[.82,2.85],[1.2,3.10],[2.05,3.14],[2.55,2.95],[2.68,2.64],[2.68,1.02]],1.83,.105,silver);
    sculpt([[2.35,1.04],[2.35,2.80],[2.72,2.86],[3.10,2.73],[3.55,2.20],[3.64,1.04]],1.83,.095,silver);
    sculpt([[3.22,1.02],[3.22,1.89],[3.58,1.97],[4.18,1.83],[4.76,1.57],[4.87,1.10]],1.56,.105,silver);
    // Wheel arches and aerodynamic side fairings.
    for (const side of [-1,1]) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(.57,.085,12,36,Math.PI),silver);
      arch.position.set(4.05,.49,side*.99);arch.castShadow=true;truck.add(arch);
      box(truck,1.55,.34,.13,2.3,.89,side*1.02,silver);
    }
    box(truck,.08,.68,1.29,4.92,1.38,0,black);
    for(let i=0;i<12;i++)box(truck,.025,.026,1.25,4.97,1.08+i*.052,0,chrome);
    box(truck,.21,.21,1.94,4.89,.83,0,chrome);
    // The previous glass was embedded in the bevelled cabin. These explicit
    // window surfaces sit OUTSIDE the sculpted body, with black rubber trim.
    function pane(points, material) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
      geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0,1,0,0,1,0,1,1],2));
      geometry.setIndex([0,1,2,0,2,3]);
      geometry.computeVertexNormals();
      // Winding is made visible on either side; window is a surface, not a cutout.
      const mesh = new THREE.Mesh(geometry, material);
      truck.add(mesh); return mesh;
    }
    const seal = mat('#10181c', .05, .8);
    seal.side = glass.side = THREE.DoubleSide;
    // Windshield slopes backwards; X matches the front cab profile plus bevel.
    const frontX = y => 3.10 + (2.73-y)*(.45/.53) + .135;
    function frontPane(yTop,yBottom,zLeft,zRight,offset,material) {
      return pane([[frontX(yTop)+offset,yTop,zLeft],[frontX(yBottom)+offset,yBottom,zLeft],
        [frontX(yBottom)+offset,yBottom,zRight],[frontX(yTop)+offset,yTop,zRight]], material);
    }
    frontPane(2.68,2.20,-.83,.83,0,seal);
    frontPane(2.64,2.24,-.78,-.024,.013,glass);
    frontPane(2.64,2.24,.024,.78,.013,glass);
    // Twin windscreen wipers sit on top of the glass, not inside the hood.
    for (const side of [-1,1]) {
      const y=2.30;
      const wiper=box(truck,.026,.026,.47,frontX(y)+.035,y,side*.40,black);
      wiper.rotation.x=side*.14;
    }
    for(const side of [-1,1]){
      const z=side*1.05;
      function sidePane(points,depth,material){return pane(points.map(([x,y])=>[x,y,side*depth]),material);}
      sidePane([[2.63,2.67],[3.02,2.67],[3.45,2.19],[2.63,2.19]],1.033,seal);
      sidePane([[2.68,2.62],[2.99,2.62],[3.36,2.24],[2.68,2.24]],1.049,glass);
      // Sleeper side window and door details.
      sidePane([[1.07,2.49],[1.55,2.49],[1.55,2.16],[1.07,2.16]],1.045,seal);
      sidePane([[1.11,2.45],[1.51,2.45],[1.51,2.20],[1.11,2.20]],1.059,glass);
      box(truck,.018,.91,.018,2.5,1.76,side*.99,black);
      box(truck,.20,.055,.055,2.95,1.97,z+side*.035,chrome);
      box(truck,1.2,.22,.33,2.85,.93,side*1.12,chrome);
      box(truck,.10,.07,.33,3.43,2.19,side*1.10,chrome);
      box(truck,.16,.34,.10,3.45,2.21,side*1.30,black);
      box(truck,.12,.23,.44,4.91,1.22,side*.69,headlight);
      const tank=cylinder(truck,.25,1.13,1.35,1.0,side*.95,chrome);tank.rotation.set(0,0,Math.PI/2);
      const exhaust=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,2.4,12),chrome);exhaust.position.set(.46,2.1,side*1.12);truck.add(exhaust);
      box(truck,1.05,.035,.016,1.56,1.83,side*1.035, gold);
    }
    // Trailer with metal trim, ribbing, rear doors and undercarriage.
    box(truck,7.5,2.72,2.18,-2.84,2.39,0,blue);
    box(truck,7.65,.10,2.22,-2.84,3.78,0,chrome);
    box(truck,7.65,.13,2.25,-2.84,1.00,0,chrome);
    box(truck,7.25,.25,1.76,-2.84,.83,0,black);
    for(const side of [-1,1]){
      const z=side*1.105;
      for(let i=0;i<15;i++) box(truck,.035,2.65,.025,-6.4+i*.51,2.39,z,blue);
      for(let i=0;i<14;i++)box(truck,.24,.07,.03,-6.3+i*.53,1.09,z+side*.03,i%2?red:paint);
    }
    box(truck,.08,2.70,2.12,-6.64,2.39,0,chrome);
    for(const z of [-.82,-.12,.12,.82])box(truck,.07,2.5,.045,-6.70,2.39,z,black);
    for(const z of [-.8,.8])box(truck,.08,.15,.26,-6.71,.93,z,tailLight);
    box(truck,.16,.18,2.16,-6.67,.67,0,chrome);
    // Side wordmark and existing company logo share the same trailer texture.
    const logoCanvas=document.createElement('canvas');logoCanvas.width=1024;logoCanvas.height=256;
    const c=logoCanvas.getContext('2d');
    if(c){
      c.fillStyle='#f7eee0';c.font='bold 112px Georgia';c.textAlign='center';c.fillText('TUZLA',512,128);
      c.fillStyle='#e9c48c';c.font='36px Arial';c.fillText('T R A N S P O R T  L L C',512,190);
      const tex=new THREE.CanvasTexture(logoCanvas);tex.colorSpace=THREE.SRGBColorSpace;
      applyBrandImage = () => {
        if (!brandImage || !brandImage.naturalWidth || !brandImage.naturalHeight) return;
        c.clearRect(0, 0, 1024, 256);
        const ratio = Math.min(300 / brandImage.naturalWidth, 184 / brandImage.naturalHeight);
        const w = brandImage.naturalWidth * ratio, h = brandImage.naturalHeight * ratio;
        c.drawImage(brandImage, 168 - w / 2, 128 - h / 2, w, h);
        c.fillStyle = '#f7eee0'; c.font = 'bold 112px Georgia'; c.textAlign = 'center';
        c.fillText('TUZLA', 650, 128, 650);
        c.fillStyle = '#e9c48c'; c.font = '36px Arial';
        c.fillText('T R A N S P O R T  L L C', 650, 190, 650);
        tex.needsUpdate = true;
      };
      const labelMat=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
      for(const side of [-1,1]){
        const m=new THREE.Mesh(new THREE.PlaneGeometry(3.55,.89),labelMat);m.position.set(-2.7,2.47,side*1.126);m.rotation.y=side<0?Math.PI:0;truck.add(m);
      }
    }
    batch(truck, truck.children.filter(obj => obj.isMesh));
    const wheels=[];
    const wheelTemplate = new THREE.Group();
    {
      const g=wheelTemplate;
      cylinder(g,.49,.36,0,0,0,rubber,32);
      for(const face of [-1,1]){
        const bead = new THREE.Mesh(new THREE.TorusGeometry(.36,.085,8,24),rubber);
        bead.position.z=face*.13;g.add(bead);
      }
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        const groove=box(g,.019,.018,.32,.484*Math.cos(a),.484*Math.sin(a),0,black);
        groove.rotation.z=a-Math.PI/2;
      }
      cylinder(g,.29,.37,0,0,0,chrome,24);
      cylinder(g,.15,.39,0,0,0,black,20);
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3;
        cylinder(g,.033,.41,.22*Math.cos(a),.22*Math.sin(a),0,chrome,8);
      }
    }

    batch(wheelTemplate, wheelTemplate.children.filter(obj=>obj.isMesh));
    for(const x of [4.05,1.1,.05,-4.85,-5.85])for(const side of [-1,1]){
      const g=wheelTemplate.clone(true);g.position.set(x,.49,side*.98);truck.add(g);wheels.push(g);
    }
    let frame=0, last=0, elapsed=0, visible=true, disposed=false;
    let bounds = null;
    let pixelRatio = 1, frameCount = 0, frameTime = 0;
    const pointer={x:0,y:0}; const smooth={x:0,y:0};
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduce=()=>motion.matches;
    const target=new THREE.Vector3(...config.target);
    function canAnimate(){return !disposed && visible && !document.hidden && !reduce();}
    function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;frameCount=0;frameTime=0;}
    function start(){if(!frame&&canAnimate())frame=requestAnimationFrame(animate);}
    function size(){
      const w=host.clientWidth,h=host.clientHeight;if(disposed||!w||!h)return;
      const wide=window.innerWidth>900;
      const dpr=Math.min(window.devicePixelRatio||1,wide?config.desktopDpr:config.mobileDpr,Math.sqrt(config.maxPixels/(w*h)));
      pixelRatio=dpr;
      renderer.setPixelRatio(pixelRatio);
      camera.aspect=w/h;
      camera.fov=wide?34:(w/h<1.2?52:43);
      camera.setViewOffset(w,h,wide?-w*.19:0,0,w,h);
      camera.updateProjectionMatrix();renderer.setSize(w,h,false);
      bounds=null;
      if(visible&&!document.hidden)renderer.render(scene,camera);
    }
    function updateActivity(){
      if(canAnimate())start();
      else {stop();if(!disposed&&visible&&!document.hidden&&reduce()){
        smooth.x=smooth.y=0;camera.position.set(...config.camera);camera.lookAt(target);renderer.render(scene,camera);
      }}
    }
    const resize=typeof ResizeObserver!=='undefined'?new ResizeObserver(size):null;
    resize?.observe(host);window.addEventListener('resize',size);size();
    const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;bounds=null;updateActivity();}):null;
    observer?.observe(host);
    const surface=view.current;
    const enter=()=>{bounds=host.getBoundingClientRect();};
    const move=(e)=>{if(e.pointerType==='touch'||reduce())return;const r=bounds||(bounds=host.getBoundingClientRect());if(!r.width||!r.height)return;pointer.x=THREE.MathUtils.clamp((e.clientX-r.left)/r.width*2-1,-1,1);pointer.y=THREE.MathUtils.clamp((e.clientY-r.top)/r.height*2-1,-1,1);};
    const leave=()=>{pointer.x=0;pointer.y=0;bounds=null;};
    const lost=(e)=>{e.preventDefault();disposed=true;stop();setUnavailable(true);};
    surface.addEventListener('pointerenter',enter);surface.addEventListener('pointermove',move,{passive:true});surface.addEventListener('pointerleave',leave);
    window.addEventListener('scroll',leave,{passive:true});
    document.addEventListener('visibilitychange',updateActivity);
    motion.addEventListener?.('change',updateActivity);
    renderer.domElement.addEventListener('webglcontextlost',lost);
    function advanceStrip(item,distance){
      const offset=distance%item.length;
      item.strip.position.x=-offset;
      item.next.position.x=item.length-offset;
    }
    function animate(now){
      frame=0;
      if(!canAnimate()){last=0;return;}
      const rawDt=last?(now-last)/1000:0;
      const dt=Math.min(rawDt,.05);last=now;
      // Adapt resolution on slower hardware, without changing animation speed
      // or triggering React renders. Ignore tab-switch/long scheduling gaps.
      if(rawDt>0&&rawDt<.25){
        frameCount++;frameTime+=rawDt;
        if(frameCount>=60){
          if(frameTime/frameCount>.023&&pixelRatio>.75){
            pixelRatio=Math.max(.70,pixelRatio*.83);
            renderer.setPixelRatio(pixelRatio);
          }
          frameCount=0;frameTime=0;
        }
      }
      elapsed+=dt;
      const speed=config.speed;
      if(asphalt) asphalt.offset.x=(elapsed*speed/3.27)%1;
      advanceStrip(roadStrip,elapsed*speed);
      advanceStrip(sceneryStrip,elapsed*speed);
      wheels.forEach(w=>{w.rotation.z=-(elapsed*speed/.49)%(Math.PI*2);});
      // Frame-rate independent easing; no React updates during animation.
      const ease=1-Math.exp(-5*dt);
      smooth.x+=(pointer.x-smooth.x)*ease;smooth.y+=(pointer.y-smooth.y)*ease;
      camera.position.set(config.camera[0]+smooth.x*1.1,config.camera[1]-smooth.y*.4,config.camera[2]-smooth.x*.65);
      camera.lookAt(target);
      renderer.render(scene,camera);
      start();
    }
    cleanup = ()=>{
      disposed=true;
      if (brandImage) { brandImage.onload = null; brandImage.onerror = null; }
      stop();observer?.disconnect();resize?.disconnect();window.removeEventListener('resize',size);
      window.removeEventListener('scroll',leave);document.removeEventListener('visibilitychange',updateActivity);motion.removeEventListener?.('change',updateActivity);
      surface.removeEventListener('pointerenter',enter);surface.removeEventListener('pointermove',move);surface.removeEventListener('pointerleave',leave);renderer.domElement.removeEventListener('webglcontextlost',lost);
      const geometries=new Set(),materials=new Set(),textures=new Set();
      scene.traverse(obj=>{if(obj.geometry)geometries.add(obj.geometry);if(obj.material)(Array.isArray(obj.material)?obj.material:[obj.material]).forEach(m=>materials.add(m));});
      geometries.forEach(g=>g.dispose());materials.forEach(m=>{Object.values(m).forEach(v=>{if(v?.isTexture)textures.add(v);});m.dispose();});textures.forEach(t=>t.dispose());
      environment?.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if(host.contains(renderer.domElement))host.removeChild(renderer.domElement);
    };
    // Load the existing Navbar asset asynchronously, without blocking the intro.
    if (applyBrandImage) {
      brandImage = new Image();
      brandImage.onload = () => {
        if (disposed) return;
        applyBrandImage();
        if (visible && !document.hidden) renderer.render(scene, camera);
      };
      brandImage.onerror = () => { /* Keep the original TUZLA wordmark. */ };
      brandImage.src = '/logo.png';
    }
    // size() already draws the first frame before announcing readiness.
    start(); setLoaded(true);
    return cleanup;
    } catch (error) {
      console.warn('Tuzla hero: WebGL unavailable; showing lightweight fallback.', error);
      if (brandImage) { brandImage.onload = null; brandImage.onerror = null; }
      if (cleanup) cleanup();
      else {
        const geometries = new Set(), materials = new Set(), textures = new Set();
        scene.traverse(obj => {
          if (obj.geometry) geometries.add(obj.geometry);
          if (obj.material) (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(m => materials.add(m));
        });
        geometries.forEach(g => g.dispose());
        materials.forEach(m => { Object.values(m).forEach(v => { if (v?.isTexture) textures.add(v); }); m.dispose(); });
        textures.forEach(t => t.dispose());
        environment?.dispose(); renderer.dispose(); renderer.forceContextLoss();
        renderer.domElement.remove();
      }
      setUnavailable(true);
      return undefined;
    }
  },[ready,config]);

  const handleSubmit = useCallback((event) => {
    event.preventDefault();
    setFeedback('Preview message: Thanks! Our team will reach out to you soon. No inquiry was sent.');
  }, []);
  return (
    <section className="tuzla-premium-hero" ref={view} aria-label="Tuzla transportation management">
      <div className="tph-world" aria-hidden="true">
        <div className="tph-canvas" ref={mount} />
        {(!loaded || unavailable) && <div className="tph-fallback" />}
      </div>
      <div className="tph-veil" aria-hidden="true" />
      <div className="tph-content">
        <p className="tph-eyebrow"><span/> LOGISTICS NETWORK / FORT WORTH, TX</p>
        <h1><span><i>Transportation</i></span><span><i><em>Management</em></i></span><span><i>Solutions</i></span></h1>
        <p className="tph-lead">Streamlining logistics with smart strategies to enhance efficiency, lower risk, and reduce costs.</p>
        <form className="tph-form" onSubmit={handleSubmit}>
          <input placeholder="Your Name" name="name" required aria-label="Your name" />
          <input placeholder="Email Address" type="email" name="email" required aria-label="Email address" />
          <button type="submit" className="tph-cta">Get Started <span aria-hidden="true">↗</span></button>
          <p className="tph-feedback">Preview only: this form does not send information.</p>
          {feedback && <p className="tph-feedback" role="status">{feedback}</p>}
        </form>
      </div>
      <div className="tph-foot">
        <span>YOUR TRUST IS OUR STRENGTH</span>
      </div>
    </section>
  );
}

export default memo(HeroSection3D);