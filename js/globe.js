// Hero scene: realistic night/day Earth with a ring of sample websites orbiting it.
import * as THREE from './three.module.min.js';

const canvas = document.getElementById('scene');
const hero = canvas.parentElement;
const tip = document.getElementById('tip');
const hint = document.getElementById('hint');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const SITES = window.SITES;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.75 : 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);

const loader = new THREE.TextureLoader();
const tex = (src, srgb = true) => {
  const t = loader.load(src, () => { loaded++; if (loaded >= toLoad) (window.introGate || Promise.resolve()).then(start); });
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
};
let loaded = 0;
const toLoad = 4 + SITES.length;

const SUN = new THREE.Vector3(-0.8, 0.3, 0.42).normalize();

/* ---------- Earth ---------- */
const R = 2;
const earth = new THREE.Group();
earth.rotation.z = 0.36;
scene.add(earth);
const spin = new THREE.Group();
earth.add(spin);

const earthMat = new THREE.ShaderMaterial({
  uniforms: { day: { value: tex('img/earth-day.jpg') }, lights: { value: tex('img/earth-lights.jpg') }, spec: { value: tex('img/earth-spec.jpg', false) }, sun: { value: SUN }, fade: { value: 0 } },
  vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vW;
    void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform sampler2D day; uniform sampler2D lights; uniform sampler2D spec; uniform vec3 sun; uniform float fade;
    varying vec2 vUv; varying vec3 vN; varying vec3 vW;
    void main(){
      vec3 n=normalize(vN); vec3 v=normalize(cameraPosition-vW);
      float d=dot(n,sun);
      float dm=smoothstep(-0.18,0.32,d);
      vec3 alb=texture2D(day,vUv).rgb;
      vec3 dayC=alb*(0.06+1.25*max(d,0.));
      float ocean=texture2D(spec,vUv).r;
      vec3 h=normalize(sun+v);
      float sp=pow(max(dot(n,h),0.),90.)*ocean*0.0*dm;
      vec3 lit=texture2D(lights,vUv).rgb*vec3(1.,.72,.42);
      vec3 nightC=lit*1.6*(1.-dm)+alb*0.03;
      vec3 c=mix(nightC,dayC,dm)+vec3(1.,.93,.85)*sp;
      float fr=pow(1.-max(dot(n,v),0.),3.2);
      c+=vec3(.32,.55,1.)*fr*(0.18+0.9*smoothstep(-0.3,0.6,d));
      c+=vec3(1.,.42,.2)*fr*0.25*smoothstep(0.35,-0.05,abs(d)) ;
      gl_FragColor=vec4(c*fade,1.);
      #include <colorspace_fragment>
    }`
});
const globe = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), earthMat);
spin.add(globe);

const cloudMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { map: { value: tex('img/earth-clouds.jpg', false) }, sun: { value: SUN }, fade: { value: 0 } },
  vertexShader: `varying vec2 vUv; varying vec3 vN; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D map; uniform vec3 sun; uniform float fade; varying vec2 vUv; varying vec3 vN;
    void main(){ float a=texture2D(map,vUv).r; float d=dot(normalize(vN),sun); float l=smoothstep(-0.2,0.5,d);
      gl_FragColor=vec4(vec3(1.)*(0.04+0.95*max(d,0.)), min(1.,a*1.15)*(0.1+0.9*l)*fade); }`
});
const clouds = new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 96, 64), cloudMat);
spin.add(clouds);

const atmoMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
  uniforms: { sun: { value: SUN }, fade: { value: 0 } },
  vertexShader: `varying vec3 vN; varying vec3 vW; void main(){ vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform vec3 sun; uniform float fade; varying vec3 vN; varying vec3 vW;
    void main(){ vec3 v=normalize(cameraPosition-vW); float i=pow(clamp(0.78+dot(normalize(vN),v),0.,1.),3.2);
      float s=0.35+0.65*smoothstep(-0.4,0.6,dot(-normalize(vN),sun)*-1.);
      gl_FragColor=vec4(vec3(.35,.6,1.)*i*1.6*s*fade,1.); }`
});
const atmo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.16, 96, 64), atmoMat);
earth.add(atmo);

// Bogotá marker + arcs
const ll = (lat, lon, r = R) => {
  const u = (lon + 180) / 360, phi = u * Math.PI * 2, la = lat * Math.PI / 180;
  return new THREE.Vector3(-Math.cos(phi) * Math.cos(la) * r, Math.sin(la) * r, Math.sin(phi) * Math.cos(la) * r);
};
const BOG = [4.71, -74.07];
const pin = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), new THREE.MeshBasicMaterial({ color: 0xff4829 }));
pin.position.copy(ll(...BOG, R * 1.003));
spin.add(pin);
const pulseMat = new THREE.MeshBasicMaterial({ color: 0xff4829, transparent: true, depthWrite: false, side: THREE.DoubleSide });
const pulse = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.045, 48), pulseMat);
pulse.position.copy(ll(...BOG, R * 1.004));
pulse.lookAt(pulse.position.clone().multiplyScalar(2));
spin.add(pulse);

const DEST = [[19.43, -99.13], [25.76, -80.19], [40.42, -3.7], [43.65, -79.38], [-34.6, -58.38], [51.5, -0.12], [34.05, -118.24]];
const arcs = DEST.map((d, i) => {
  const a = ll(...BOG), b = ll(...d);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const h = 1 + a.distanceTo(b) * 0.28;
  mid.normalize().multiplyScalar(R * h);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const pts = curve.getPoints(80);
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const t = new Float32Array(pts.length).map((_, j) => j / (pts.length - 1));
  geo.setAttribute('t', new THREE.BufferAttribute(t, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { p: { value: 0 }, fade: { value: 0 } },
    vertexShader: `attribute float t; varying float vt; void main(){ vt=t; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float p; uniform float fade; varying float vt;
      void main(){ float head=p; float tail=p-0.45; float a=smoothstep(tail,head,vt)*step(vt,head); a*=0.85*fade; gl_FragColor=vec4(1.,.36,.2,a); }`
  });
  const line = new THREE.Line(geo, mat);
  spin.add(line);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffb199, transparent: true }));
  dot.position.copy(b.clone().multiplyScalar(1.002));
  spin.add(dot);
  return { mat, dot, offset: i * 0.9 + Math.random() * 0.5 };
});

/* ---------- Stars ---------- */
{
  const n = 2600, pos = new Float32Array(n * 3), sz = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(40 + Math.random() * 40);
    pos.set([v.x, v.y, v.z], i * 3); sz[i] = Math.random() ** 3 * 2.2 + 0.4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('s', new THREE.BufferAttribute(sz, 1));
  var starMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { time: { value: 0 }, dpr: { value: renderer.getPixelRatio() }, fade: { value: 0 } },
    vertexShader: `attribute float s; uniform float time; uniform float dpr; varying float a;
      void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=s*dpr;
        a=0.35+0.65*(0.5+0.5*sin(time*0.8+position.x*3.1+position.y*1.7)); a*=min(1.,s); }`,
    fragmentShader: `uniform float fade; varying float a; void main(){ vec2 c=gl_PointCoord-.5; float d=length(c); if(d>.5) discard; gl_FragColor=vec4(vec3(1.,.96,.92),a*(1.-d*2.)*fade); }`
  });
  scene.add(new THREE.Points(g, starMat));
}

/* ---------- Ring of websites ---------- */
const ring = new THREE.Group();
const ringTilt = new THREE.Group();
ringTilt.rotation.set(0.2, 0, -0.07);
ringTilt.add(ring);
scene.add(ringTilt);
const N = SITES.length;
const RR = 3.55;
const STEP = Math.PI * 2 / N;
const TH = STEP * 0.84;
const PH = RR * TH / 1.6;

const panelVS = `varying vec2 vUv; varying vec3 vN; varying vec3 vW;
  void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const panelFS = `uniform sampler2D map; uniform float fade; uniform float hover; uniform float aspect;
  varying vec2 vUv; varying vec3 vN; varying vec3 vW;
  float sdBox(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
  void main(){
    vec2 p=(vUv-.5)*vec2(aspect,1.);
    float d=sdBox(p, vec2(aspect*.5,.5), .035);
    float aa=fwidth(d);
    float m=1.-smoothstep(-aa,aa,d);
    if(m<.01) discard;
    vec3 v=normalize(cameraPosition-vW);
    float face=dot(normalize(vN),v);
    vec3 c;
    if(gl_FrontFacing){
      c=texture2D(map,vUv).rgb;
      c*=0.55+0.45*smoothstep(-.1,.7,face);
      c+=vec3(1.)*0.06*hover;
      float edge=1.-smoothstep(0.,aa*2.5,abs(d+aa*1.5));
      c=mix(c,vec3(1.,.42,.28),edge*hover);
    } else {
      c=texture2D(map,vec2(1.-vUv.x,vUv.y)).rgb*0.16+vec3(.012,.012,.018);
    }
    gl_FragColor=vec4(c,m*fade);
    #include <colorspace_fragment>
  }`;

const panels = SITES.map((s, i) => {
  const geo = new THREE.CylinderGeometry(RR, RR, PH, 40, 1, true, -TH / 2, TH);
  const mat = new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide,
    extensions: { derivatives: true },
    uniforms: { map: { value: tex('img/site-' + s.k + '.jpg') }, fade: { value: 0 }, hover: { value: 0 }, aspect: { value: RR * TH / PH } },
    vertexShader: panelVS, fragmentShader: panelFS
  });
  const m = new THREE.Mesh(geo, mat);
  const pivot = new THREE.Group();
  pivot.rotation.y = i * STEP;
  pivot.add(m);
  ring.add(pivot);
  m.userData = { i, hover: 0, target: 0, lift: 0 };
  return m;
});

/* ---------- Layout ---------- */
let W = 1, H = 1, mobile = false;
function resize() {
  W = hero.clientWidth; H = hero.clientHeight;
  mobile = W < 700;
  renderer.setSize(W, H, false);
  camera.aspect = W / H;
  const hf = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
  const need = (mobile ? 3.0 : 5.2) / Math.tan(hf);
  camera.userData.z = THREE.MathUtils.clamp(need, mobile ? 13 : 12.2, 26);
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

/* ---------- Interaction ---------- */
let vel = reduce ? 0 : 0.0022, drag = null, dragVel = 0, ringRot = 0.0, hovered = -1;
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), mouse = { x: 0, y: 0, tx: 0, ty: 0 };
function pick(e) {
  const r = canvas.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const hits = ray.intersectObjects(panels.concat(globe), false);
  if (!hits.length || hits[0].object === globe) return -1;
  const o = hits[0].object;
  const n = hits[0].face.normal.clone().transformDirection(o.matrixWorld);
  return n.dot(ray.ray.direction) < 0 ? o.userData.i : -1;
}
canvas.addEventListener('pointerdown', e => {
  drag = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, id: e.pointerId };
  dragVel = 0;
});
addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  mouse.tx = ((e.clientX - r.left) / r.width - 0.5);
  mouse.ty = ((e.clientY - r.top) / r.height - 0.5);
  if (drag && e.pointerId === drag.id) {
    const dx = e.clientX - drag.x;
    drag.moved += Math.abs(dx) + Math.abs(e.clientY - drag.y);
    drag.x = e.clientX; drag.y = e.clientY;
    if (drag.moved > 6) { canvas.classList.add('drag'); canvas.setPointerCapture?.(e.pointerId); }
    const d = dx / W * 3.2;
    ringRot += d; dragVel = d;
    hideHint();
  } else if (fine && e.target === canvas) {
    const i = pick(e);
    setHover(i);
    if (i >= 0) {
      tip.style.left = (e.clientX - hero.getBoundingClientRect().left + 16) + 'px';
      tip.style.top = (e.clientY - hero.getBoundingClientRect().top - 64) + 'px';
    }
  }
});
addEventListener('pointerup', e => {
  if (!drag || e.pointerId !== drag.id) return;
  canvas.classList.remove('drag');
  if (drag.moved < 6) {
    const i = pick(e);
    if (i >= 0) window.openSite(i);
  } else vel = THREE.MathUtils.clamp(dragVel, -0.08, 0.08);
  drag = null;
});
canvas.addEventListener('pointerleave', () => setHover(-1));
function setHover(i) {
  if (i === hovered) return;
  hovered = i;
  panels.forEach((p, j) => p.userData.target = j === i ? 1 : 0);
  canvas.classList.toggle('point', i >= 0);
  if (i >= 0) {
    tip.querySelector('b').textContent = SITES[i].n;
    tip.querySelector('small').textContent = SITES[i].t + ' · ejemplo';
    tip.classList.add('on');
  } else tip.classList.remove('on');
}
let hintTimer = setTimeout(() => hint.classList.add('on'), 3200);
function hideHint() { clearTimeout(hintTimer); hint.classList.remove('on'); }

let scrollP = 0;
addEventListener('scroll', () => { scrollP = Math.min(1, scrollY / H); }, { passive: true });

let visible = true;
new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && started) loop(); }).observe(hero);
document.addEventListener('visibilitychange', () => { if (!document.hidden && started) loop(); });

/* ---------- Intro + loop ---------- */
const easeOut = t => 1 - Math.pow(1 - t, 4);
const easeOutExpo = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
let started = false, t0 = 0, running = false;
const baseSpin = -0.28 + 0.35;
spin.rotation.y = baseSpin;

function start() {
  if (started) return;
  started = true;
  t0 = performance.now();
  document.documentElement.classList.add('ready');
  loop();
}
(window.introGate || Promise.resolve()).then(() => setTimeout(() => { if (!started) start(); }, 4000));

let last = performance.now();
function loop() {
  if (running) return;
  running = true;
  requestAnimationFrame(frame);
}
function frame(now) {
  running = false;
  if (!visible || document.hidden) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const t = (now - t0) / 1000;
  const k = reduce ? 1 : easeOut(Math.min(1, t / 2.4));
  const ke = reduce ? 1 : easeOutExpo(Math.min(1, t / 2.8));

  earthMat.uniforms.fade.value = cloudMat.uniforms.fade.value = atmoMat.uniforms.fade.value = Math.min(1, reduce ? 1 : t / 1.4);
  starMat.uniforms.fade.value = Math.min(1, reduce ? 1 : t / 2);
  starMat.uniforms.time.value = t;

  // globe slowly rotates eastward
  if (!reduce) spin.rotation.y = baseSpin + t * 0.035;
  clouds.rotation.y = reduce ? 0 : t * 0.006;
  earth.scale.setScalar(0.92 + 0.08 * k);

  // ring: arrives spinning, settles into drift
  if (!drag) {
    const target = reduce ? 0 : (hovered >= 0 ? 0.0004 : 0.0022);
    vel += (target - vel) * Math.min(1, dt * 1.6);
    ringRot += vel * dt * 60;
  }
  const intro = reduce ? 0 : (1 - ke) * 2.6;
  ring.rotation.y = ringRot - intro;
  const rs = 1 + (1 - ke) * 0.9;
  ring.scale.set(rs, 1, rs);
  panels.forEach((p, i) => {
    const u = p.userData;
    const local = reduce ? 1 : Math.min(1, Math.max(0, (t - 0.35 - i * 0.07) / 0.9));
    p.material.uniforms.fade.value = local;
    u.hover += (u.target - u.hover) * Math.min(1, dt * 12);
    p.material.uniforms.hover.value = u.hover;
    const s = 1 + u.hover * 0.06;
    p.scale.set(s, s, s);
  });

  // pin pulse + arcs
  const pp = (t % 2.2) / 2.2;
  pulse.scale.setScalar(1 + pp * 3.5);
  pulseMat.opacity = (1 - pp) * 0.8 * Math.min(1, t / 2);
  arcs.forEach(a => {
    const c = ((t * 0.32 + a.offset) % 3.2);
    a.mat.uniforms.p.value = c;
    a.mat.uniforms.fade.value = Math.min(1, Math.max(0, (t - 1.5) / 1.5));
    a.dot.material.opacity = Math.min(1, Math.max(0, c - 0.95) * 3) * (1 - Math.max(0, c - 2.6) * 1.6);
  });

  // camera: gentle parallax + scroll dolly
  mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
  const z = camera.userData.z * (1 + (1 - k) * 0.12) + scrollP * 2.5;
  const lookY = mobile ? 0.2 : 0.62;
  camera.position.set(mouse.x * (reduce ? 0 : 0.6), 1.3 - mouse.y * (reduce ? 0 : 0.35) + scrollP * 1.2, z);
  camera.lookAt(0, lookY + scrollP * 0.8, 0);
  ringTilt.rotation.x = 0.2 + scrollP * 0.25;

  renderer.render(scene, camera);
  loop();
}
