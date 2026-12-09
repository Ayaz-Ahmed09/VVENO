import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ventures } from '../data/content.js'

/**
 * THE INK — the substance of the house.
 *
 * InkField   : one gold flow-field, and a scroll film inside it.
 *              Grains are advected by curl noise (fBm, never sines).
 *              Scroll does not move the field — it drives a camera
 *              deeper through five business plates, one frame at a time.
 *              The dolly is a critically damped spring (mass, no bounce).
 *              One renderer. Plates are the photographs already on the
 *              page — never a downloaded image sequence.
 * EngravedMetal : display type as liquid gold — a live flowmap (ping-pong
 *              FBO) the pointer stirs like a viscous fluid; the letter
 *              mask is displaced by it with chromatic dispersion at the
 *              fringe, boiling slowly even at rest. The metal is never
 *              still; it is only calm.
 *
 * Rules of the house: DOM never read inside a render loop; loops sleep
 * when offscreen or hidden; reduced-motion gets a single settled frame;
 * no WebGL → the crisp gilded fallback stands.
 */

/* Ashima simplex 3D — the organic noise both shaders breathe through. */
const SNOISE = /* glsl */ `
vec3 mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 mod289(vec4 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`

/* ─────────────────────────── THE INK FIELD ─────────────────────────── */

const INK_VERT = /* glsl */ `
uniform float uTime;
uniform float uPhase;
uniform float uTurb;
uniform float uPour;
uniform float uSize;
uniform vec3 uTrail[10];
attribute float aSeed;
varying float vAlpha;
varying float vTint;
${SNOISE}

vec2 curl2(vec2 p, float ph){
  float e = 0.12;
  float a = snoise(vec3(p.x, p.y + e, ph));
  float b = snoise(vec3(p.x, p.y - e, ph));
  float c = snoise(vec3(p.x + e, p.y, ph));
  float d = snoise(vec3(p.x - e, p.y, ph));
  return vec2(a - b, d - c) / (2.0 * e);
}

void main(){
  vec3 base = position;

  // fBm-organic advection — the field breathes, it never loops
  vec2 flow = curl2(base.xy * 0.22, uPhase) * (0.55 + uTurb * 1.8);
  flow += curl2(base.xy * 0.7 + 31.7, uPhase * 1.7) * 0.18;

  // the wake: impulses with memory, dying viscously
  vec2 wake = vec2(0.0);
  for (int i = 0; i < 10; i++){
    vec3 t = uTrail[i];
    vec2 d = base.xy - t.xy;
    float f = exp(-dot(d, d) * 1.6) * t.z;
    wake += vec2(-d.y, d.x) * f * 1.4 + d * f * 0.3;
  }

  vec3 p = base;
  p.xy += flow * 0.5 + wake;
  p.y += uPour;
  p.z += snoise(vec3(base.xy * 0.3, uPhase * 0.6)) * 0.8;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float twinkle = snoise(vec3(base.xy * 1.7, uTime * 0.35 + aSeed * 20.0)) * 0.5 + 0.5;
  float dist = max(1.15, -mv.z);
  gl_PointSize = uSize * (0.55 + twinkle * 0.9) * (140.0 / dist);
  vTint = 0.55 + twinkle * 0.45;
  vAlpha = (0.08 + twinkle * 0.16) * smoothstep(1.15, 2.8, dist) * smoothstep(30.0, 8.0, dist);
}
`

const INK_FRAG = /* glsl */ `
uniform vec3 uGold;
varying float vAlpha;
varying float vTint;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.04, d) * vAlpha;
  gl_FragColor = vec4(uGold * vTint, a);
}
`

/* Film stations. Scroll quantizes onto these frames; the camera
   spring follows. HOLD is the in-focus distance — plates are sized
   for it, so perspective does the growing, not a scale tween. */
const FOV = 48
const FRAMES = 64
const HOLD = 1.72
const SPACING = 5.6
const PLATE_Z = ventures.map((_, i) => -HOLD - i * SPACING)
const START_Z = PLATE_Z[0] + 4.5
const END_Z = PLATE_Z[PLATE_Z.length - 1] - 4.8

function stepSpring(state, target, k, dt) {
  const c = 2 * Math.sqrt(k)
  const a = -k * (state.x - target) - c * state.v
  state.v += a * dt
  state.x += state.v * dt
}

function applyCover(tex, imgW, imgH, frameAspect) {
  const imgAspect = imgW / Math.max(1, imgH)
  tex.wrapS = THREE.ClampToEdgeWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  if (imgAspect > frameAspect) {
    const vis = frameAspect / imgAspect
    tex.repeat.set(vis, 1)
    tex.offset.set((1 - vis) / 2, 0)
  } else {
    const vis = imgAspect / Math.max(0.01, frameAspect)
    tex.repeat.set(1, vis)
    tex.offset.set(0, (1 - vis) / 2)
  }
  tex.userData.baseOffset = tex.offset.clone()
}

function plateAlpha(ahead) {
  // In focus near HOLD. The next plate is SPACING further, so the
  // falloff is steep enough that only one business leads the frame.
  if (ahead < 0.18) return 0
  if (ahead < 0.62) return (ahead - 0.18) / 0.44
  if (ahead < 2.45) return 1
  const far = (ahead - 2.45) / 4.8
  if (far < 1) return 1 - far * 0.86
  const tail = (ahead - 7.25) / 5.5
  if (tail < 1) return 0.14 * (1 - tail)
  return 0
}

export function InkField() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 767px)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    let w = window.innerWidth
    let h = window.innerHeight
    const dprCap = small ? 1.25 : 1.5
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap))
    renderer.setSize(w, h)
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.pointerEvents = 'none'
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(FOV, w / Math.max(1, h), 0.05, 90)
    camera.position.z = START_Z

    const COUNT = small ? 750 : 3000
    const positions = new Float32Array(COUNT * 3)
    const seeds = new Float32Array(COUNT)
    const fovRad = (FOV * Math.PI) / 360
    for (let i = 0; i < COUNT; i += 1) {
      const z = 5 - Math.random() * 44
      const halfH = Math.tan(fovRad) * (2.4 + Math.random() * 9)
      const halfW = halfH * Math.max(w / Math.max(1, h), 0.65) * 1.25
      positions[i * 3] = (Math.random() * 2 - 1) * halfW
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * halfH
      positions[i * 3 + 2] = z
      seeds[i] = Math.random()
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))

    const trail = Array.from({ length: 10 }, () => new THREE.Vector3(999, 999, 0))
    const uniforms = {
      uTime: { value: 0 },
      uPhase: { value: 4.2 },
      uTurb: { value: 0 },
      uPour: { value: 0 },
      uSize: { value: small ? 2.2 : 2.6 },
      uGold: { value: new THREE.Color('#d4af67') },
      uTrail: { value: trail },
    }
    const mat = new THREE.ShaderMaterial({
      vertexShader: INK_VERT,
      fragmentShader: INK_FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geo, mat)
    points.renderOrder = 2
    scene.add(points)

    const plateGeo = new THREE.PlaneGeometry(1, 1)
    const plates = []
    const loader = new THREE.TextureLoader()
    let dead = false

    const layoutPlates = () => {
      const aspect = w / Math.max(1, h)
      const vH = 2 * Math.tan(fovRad) * HOLD
      const vW = vH * aspect
      const ph = vH * 1.08
      const pw = vW * 1.34
      const y = vH * (small ? 0.14 : 0.18)
      for (const plate of plates) {
        plate.scale.set(pw, ph, 1)
        plate.position.y = y
        const img = plate.userData.img
        if (img) applyCover(plate.userData.tex, img.w, img.h, pw / ph)
      }
    }

    ventures.forEach((venture, index) => {
      loader.load(
        venture.image,
        (tex) => {
          if (dead) {
            tex.dispose()
            return
          }
          tex.colorSpace = THREE.SRGBColorSpace
          tex.minFilter = THREE.LinearMipmapLinearFilter
          tex.magFilter = THREE.LinearFilter
          tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
          const plateMat = new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            opacity: 0,
            depthWrite: true,
            depthTest: true,
            toneMapped: false,
          })
          const mesh = new THREE.Mesh(plateGeo, plateMat)
          mesh.position.z = PLATE_Z[index]
          mesh.renderOrder = 1
          mesh.userData = {
            index,
            mat: plateMat,
            tex,
            img: { w: tex.image.width || 1, h: tex.image.height || 1 },
          }
          scene.add(mesh)
          plates.push(mesh)
          layoutPlates()
          if (reduced) {
            cam.x = PLATE_Z[0] + HOLD
            camera.position.z = cam.x
            syncPlates(0, 0.016, 0)
            renderer.render(scene, camera)
          }
        },
        undefined,
        () => {},
      )
    })

    let progress = 0
    let stations = PLATE_Z.map((z, i) => ({ p: 0.32 + i * 0.09, z: z + HOLD }))
    const readProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      progress = Math.min(1, Math.max(0, window.scrollY / max))
    }
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const y = window.scrollY
      const next = ventures.map((venture, i) => {
        const el = document.getElementById(venture.id)
        if (!el) return stations[i] || { p: 0.32 + i * 0.09, z: PLATE_Z[i] + HOLD }
        const top = el.getBoundingClientRect().top + y
        const focus = top + el.offsetHeight * 0.2
        return {
          p: Math.min(0.94, Math.max(0.05, focus / max)),
          z: PLATE_Z[i] + HOLD,
        }
      })
      next.sort((a, b) => a.p - b.p)
      for (let i = 1; i < next.length; i += 1) {
        if (next[i].p <= next[i - 1].p + 0.015) next[i].p = next[i - 1].p + 0.015
      }
      stations = next
      readProgress()
    }
    const zAt = (p) => {
      const frame = Math.round(THREE.MathUtils.clamp(p, 0, 1) * (FRAMES - 1))
      const fp = frame / (FRAMES - 1)
      const knots = [{ p: 0, z: START_Z }, ...stations, { p: 1, z: END_Z }]
      for (let i = 0; i < knots.length - 1; i += 1) {
        const a = knots[i]
        const b = knots[i + 1]
        if (fp <= b.p || i === knots.length - 2) {
          const span = Math.max(1e-4, b.p - a.p)
          const u = THREE.MathUtils.clamp((fp - a.p) / span, 0, 1)
          return a.z + (b.z - a.z) * u
        }
      }
      return END_Z
    }

    const cam = { x: START_Z, v: 0 }
    const lookX = { x: 0, v: 0 }
    const lookY = { x: 0, v: 0 }
    let targetLookX = 0
    let targetLookY = 0
    let scrollVel = 0
    let prevP = 0
    let turb = 0
    let pour = 0
    let shutter = 0
    let lastFrame = 0
    let lastPX = 0
    let lastPY = 0
    let firstMove = true

    const onScroll = () => {
      readProgress()
    }
    const onResize = () => {
      w = window.innerWidth
      h = window.innerHeight
      camera.aspect = w / Math.max(1, h)
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap))
      renderer.setSize(w, h)
      layoutPlates()
      measure()
    }
    const onMove = (event) => {
      if (!fine) return
      const nx = (event.clientX / Math.max(1, w)) * 2 - 1
      const ny = -((event.clientY / Math.max(1, h)) * 2 - 1)
      targetLookX = nx * (small ? 0.05 : 0.12)
      targetLookY = ny * (small ? 0.03 : 0.06)
      if (firstMove) {
        lastPX = event.clientX
        lastPY = event.clientY
        firstMove = false
        return
      }
      const dx = event.clientX - lastPX
      const dy = event.clientY - lastPY
      lastPX = event.clientX
      lastPY = event.clientY
      const speed = Math.min(Math.hypot(dx, dy) * 0.012, 1)
      if (speed < 0.02) return
      trail.shift()
      const t = trail[9] || new THREE.Vector3()
      t.set(nx * 5.5, ny * 3.2, 0.2 + speed * 0.8)
      trail.push(t)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    measure()
    const measureLater = window.setTimeout(measure, 500)

    const clock = new THREE.Clock()
    let raf = 0
    let running = true

    const syncPlates = (frameIndex, dt, vel) => {
      const tilt = THREE.MathUtils.clamp(-(vel || 0) * 0.028, -0.03, 0.03)
      const step = Number.isFinite(dt) && dt > 0 ? dt : 0.016
      for (const plate of plates) {
        const ahead = cam.x - plate.position.z
        const alpha = plateAlpha(ahead) * 0.3 * (1 - shutter * 0.18)
        const tex = plate.userData.tex
        const base = tex.userData.baseOffset
        if (base) {
          const pose = (frameIndex + plate.userData.index) % 8
          const driftX = ((pose - 3.5) / 8) * 0.012
          const driftY = ((((pose * 3) % 5) - 2) / 8) * 0.008
          tex.offset.set(
            THREE.MathUtils.clamp(base.x + driftX, 0, Math.max(0, 1 - tex.repeat.x)),
            THREE.MathUtils.clamp(base.y + driftY, 0, Math.max(0, 1 - tex.repeat.y)),
          )
        }
        plate.material.opacity = alpha
        plate.visible = alpha > 0.012
        plate.material.depthWrite = false
        plate.rotation.x = THREE.MathUtils.damp(plate.rotation.x, tilt, 5, step)
      }
    }

    const frame = () => {
      if (!running) return
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime

      const frameIndex = Math.round(progress * (FRAMES - 1))
      if (frameIndex !== lastFrame) {
        shutter = 1
        lastFrame = frameIndex
      }
      shutter *= Math.exp(-dt * 16)

      const raw = (progress - prevP) / Math.max(dt, 1e-4)
      prevP = progress
      scrollVel = THREE.MathUtils.lerp(scrollVel, raw, 1 - Math.exp(-dt * 7))
      if (Math.abs(scrollVel) < 0.015) scrollVel = 0
      scrollVel = THREE.MathUtils.clamp(scrollVel, -1.35, 1.35)

      const targetZ = zAt(progress)
      if (Number.isFinite(targetZ)) stepSpring(cam, targetZ, reduced ? 0 : 38, dt)
      stepSpring(lookX, reduced ? 0 : targetLookX, 70, dt)
      stepSpring(lookY, reduced ? 0 : targetLookY, 70, dt)

      camera.position.set(lookX.x, lookY.x, cam.x)
      camera.lookAt(lookX.x * 0.22, lookY.x * 0.2, cam.x - 12)

      const kick = Math.min(1, Math.abs(scrollVel) * 1.6)
      turb = Math.max(turb * Math.exp(-dt * 1.5), kick)
      pour += scrollVel * dt * 4.5
      pour *= Math.exp(-dt * 2.4)
      pour = THREE.MathUtils.clamp(pour, -0.55, 0.55)

      uniforms.uTime.value = t
      uniforms.uTurb.value = turb
      uniforms.uPour.value = pour
      uniforms.uPhase.value += reduced ? 0 : dt * (0.09 + turb * 0.35)
      for (let i = 0; i < 10; i += 1) {
        trail[i].z *= Math.exp(-dt * 4.2)
        if (trail[i].z < 0.01) trail[i].z = 0
      }

      syncPlates(frameIndex, dt, scrollVel)

      renderer.render(scene, camera)
      if (!reduced) raf = requestAnimationFrame(frame)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running && !reduced) {
        running = true
        clock.getDelta()
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    if (reduced) {
      cam.x = START_Z
      renderer.render(scene, camera)
    } else {
      raf = requestAnimationFrame(frame)
    }

    return () => {
      dead = true
      running = false
      cancelAnimationFrame(raf)
      window.clearTimeout(measureLater)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisibility)
      document.documentElement.classList.remove('veno-reel')
      ventures.forEach((venture) => {
        document.documentElement.classList.remove(`reel-${venture.id}`)
      })
      geo.dispose()
      mat.dispose()
      for (const plate of plates) {
        plate.userData.tex.dispose()
        plate.userData.mat.dispose()
        scene.remove(plate)
      }
      plateGeo.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}

/* ────────────────────────── ENGRAVED METAL ────────────────────────── */

const METAL_SIM_FRAG = /* glsl */ `
uniform sampler2D uPrev;
uniform vec2 uPoint;
uniform vec2 uForce;
uniform float uAspect;
varying vec2 vUv;
void main(){
  vec2 vel = texture2D(uPrev, vUv).xy * 0.965;
  // 8-bit decay floor: the viscous trail must die to true zero
  vel -= sign(vel) * 0.0009;
  vel = max(abs(vel) - 0.0006, 0.0) * sign(vel);
  vec2 d = vUv - uPoint;
  d.x *= uAspect;
  float splat = exp(-dot(d, d) / 0.0022);
  vel += uForce * splat;
  gl_FragColor = vec4(clamp(vel, -1.5, 1.5), 0.0, 1.0);
}
`

const METAL_FRAG = /* glsl */ `
uniform sampler2D uMask;
uniform sampler2D uFlow;
uniform float uTime;
uniform float uVel;
uniform vec3 uGoldDeep;
uniform vec3 uGold;
uniform vec3 uGoldLight;
varying vec2 vUv;
${SNOISE}

void main(){
  vec2 flow = texture2D(uFlow, vUv).xy;

  // the liquid: pointer memory + a slow, endless boil (never a sine)
  float boil = snoise(vec3(vUv * 3.2, uTime * 0.055));
  float boil2 = snoise(vec3(vUv * 7.1 + 13.0, uTime * 0.04));
  vec2 quv = vUv
    + flow * 0.038
    + vec2(boil, boil2) * (0.0012 + uVel * 0.012);

  // chromatic dispersion at the moving fringe
  float mr = texture2D(uMask, quv + flow * 0.02).a;
  float mg = texture2D(uMask, quv + flow * 0.032).a;
  float mb = texture2D(uMask, quv + flow * 0.045).a;
  float mask = clamp((mr + mg + mb) / 3.0, 0.0, 1.0);

  // molten gold: fBm banding + heat where the metal moves
  float band = snoise(vec3(quv * 2.4, uTime * 0.035)) * 0.5 + 0.5;
  float depth = snoise(vec3(quv * 5.0, uTime * 0.02 + 40.0)) * 0.5 + 0.5;
  vec3 gold = mix(uGoldDeep, uGold, smoothstep(0.2, 0.8, band));
  gold = mix(gold, uGoldLight, pow(depth, 3.0) * 0.55);

  // heat: the stir leaves a glow that dies like warm metal
  float heat = clamp(length(flow) * 2.4, 0.0, 1.0);
  gold += vec3(1.0, 0.93, 0.72) * heat * 0.4;

  // edge ember: the cut of the engraving catches light
  float edge = mask * (1.0 - mask) * 4.0;
  gold += uGoldLight * edge * 0.35;

  float alpha = mask * 0.98 + edge * 0.25;
  gl_FragColor = vec4(gold, clamp(alpha, 0.0, 1.0));
}
`

const QUAD_VERT = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export function EngravedMetal({ text = 'VENO', className = '' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

    // — the mask: the word, cut as the house writes it —
    const maskCanvas = document.createElement('canvas')
    const maskCtx = maskCanvas.getContext('2d')
    const maskTex = new THREE.CanvasTexture(maskCanvas)

    const drawMask = () => {
      const wpx = Math.max(wrap.clientWidth, 2)
      const hpx = Math.max(wrap.clientHeight, 2)
      maskCanvas.width = Math.round(wpx * 1.2)
      maskCanvas.height = Math.round(hpx * 1.2)
      maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height)
      maskCtx.fillStyle = '#ffffff'
      maskCtx.textAlign = 'center'
      maskCtx.textBaseline = 'middle'
      try {
        maskCtx.letterSpacing = '0.03em'
      } catch {
        /* older engines: default spacing */
      }
      const size = Math.min(maskCanvas.height * 0.82, maskCanvas.width * 0.24)
      maskCtx.font = `320 ${size}px "Fraunces Variable", "Fraunces", Georgia, serif`
      maskCtx.fillText(text, maskCanvas.width / 2, maskCanvas.height / 2 + size * 0.04)
      maskTex.needsUpdate = true
      return { wpx, hpx }
    }

    let dims = drawMask()
    renderer.setSize(dims.wpx, dims.hpx, false)

    // — the flowmap: where the pointer stirs, with viscous memory —
    const RT_SIZE = 128
    const rtOpts = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
    }
    let rtA = new THREE.WebGLRenderTarget(RT_SIZE, RT_SIZE, rtOpts)
    let rtB = new THREE.WebGLRenderTarget(RT_SIZE, RT_SIZE, rtOpts)

    const simScene = new THREE.Scene()
    const simCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const simUniforms = {
      uPrev: { value: rtA.texture },
      uPoint: { value: new THREE.Vector2(-10, -10) },
      uForce: { value: new THREE.Vector2(0, 0) },
      uAspect: { value: dims.wpx / dims.hpx },
    }
    const simMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: METAL_SIM_FRAG,
      uniforms: simUniforms,
    })
    simScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), simMat))

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const uniforms = {
      uMask: { value: maskTex },
      uFlow: { value: rtA.texture },
      uTime: { value: 0 },
      uVel: { value: 0 },
      uGoldDeep: { value: new THREE.Color('#a9803a') },
      uGold: { value: new THREE.Color('#d4af67') },
      uGoldLight: { value: new THREE.Color('#efd9a0') },
    }
    const mat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: METAL_FRAG,
      uniforms,
      transparent: true,
    })
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat))

    // — inputs (accumulated, applied per frame; no layout reads in-loop) —
    let pendingForce = new THREE.Vector2(0, 0)
    let pendingPoint = new THREE.Vector2(-10, -10)
    let vel = 0
    let lastScroll = window.scrollY

    const onMove = (event) => {
      const rect = wrap.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = 1 - (event.clientY - rect.top) / rect.height
      if (x < -0.05 || x > 1.05 || y < -0.05 || y > 1.05) return
      const dx = event.movementX || 0
      const dy = event.movementY || 0
      pendingForce.x += Math.max(-0.8, Math.min(0.8, dx * 0.012))
      pendingForce.y += Math.max(-0.8, Math.min(0.8, -dy * 0.012))
      pendingPoint.set(x, y)
    }

    const onScroll = () => {
      vel = Math.min(1, vel + Math.abs(window.scrollY - lastScroll) * 0.0035)
      lastScroll = window.scrollY
      wake()
    }

    // — loop: only while the engraving is on stage —
    let raf = 0
    let running = false
    let onStage = false
    let booted = false

    const clock = new THREE.Clock()

    const renderFrame = () => {
      const t = clock.getElapsedTime()
      uniforms.uTime.value = t
      vel *= 0.93
      uniforms.uVel.value = vel

      simUniforms.uPoint.value.copy(pendingPoint)
      simUniforms.uForce.value.copy(pendingForce)
      pendingForce.multiplyScalar(0.6)

      renderer.setRenderTarget(rtB)
      renderer.render(simScene, simCamera)
      renderer.setRenderTarget(null)
      uniforms.uFlow.value = rtB.texture
      const swap = rtA
      rtA = rtB
      rtB = swap
      simUniforms.uPrev.value = rtA.texture

      renderer.render(scene, camera)
      if (!booted) {
        booted = true
        setLive(true)
      }
    }

    const tick = () => {
      if (!running) return
      renderFrame()
      raf = requestAnimationFrame(tick)
    }

    const wake = () => {
      if (running || !onStage || reduced) return
      running = true
      raf = requestAnimationFrame(tick)
    }

    const sleep = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        onStage = entry.isIntersecting
        if (onStage) wake()
        else sleep()
      },
      { threshold: 0.05 },
    )
    io.observe(wrap)

    const onVisibility = () => {
      if (document.hidden) sleep()
      else if (onStage) wake()
    }
    document.addEventListener('visibilitychange', onVisibility)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    const onResize = () => {
      dims = drawMask()
      renderer.setSize(dims.wpx, dims.hpx, false)
      simUniforms.uAspect.value = dims.wpx / dims.hpx
      if (reduced) renderFrame()
    }
    window.addEventListener('resize', onResize)

    // fonts must be in before the first cut of the word
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        onResize()
        if (reduced || !onStage) renderFrame()
      })
    }

    if (reduced) renderFrame()
    else if (onStage) wake()

    return () => {
      sleep()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      simMat.dispose()
      mat.dispose()
      rtA.dispose()
      rtB.dispose()
      renderer.dispose()
    }
  }, [text])

  return (
    <span ref={wrapRef} className={`relative block ${className}`}>
      {/* Geometry + visual fallback — holds the box whether metal or not */}
      <span
        aria-hidden="true"
        className={`display gilded block transition-opacity duration-500 ${
          live ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {text}
      </span>
      {/* The word, always readable */}
      <span className="sr-only">{text}</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          live ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  )
}
