import { createContext, useContext, useRef, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshStandardMaterial, MeshBasicMaterial, Object3D, CanvasTexture, RepeatWrapping } from 'three'
import { S, env } from '../animations/state'

// Fine brushed-metal streaks, generated once. Used as a roughness map so reflections break up like machined steel.
function brushed() {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const x = c.getContext('2d'); x.fillStyle = '#8a8a8a'; x.fillRect(0, 0, 256, 256)
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < 1600; i++) { const g = 90 + r() * 110; x.strokeStyle = `rgba(${g},${g},${g},0.35)`; x.beginPath(); const y = r() * 256, a = r() * 256; x.moveTo(a, y); x.lineTo(a + 20 + r() * 90, y); x.stroke() }
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 4
  return t
}
const map = brushed()
const mk = (color, metalness, roughness, rm) => new MeshStandardMaterial({ color, metalness, roughness, ...(rm ? { roughnessMap: map } : {}) })
// Shared PBR materials (module-level, reused by every mesh).
export const mats = {
  steel: mk('#e6e6e6', 0.95, 0.5, true), dark: mk('#4a4a4a', 0.9, 0.7, true), black: mk('#0d0d0d', 0.7, 0.45),
  accent: mk('#FFD400', 0.25, 0.38), yellow: mk('#FFD400', 0.6, 0.28), brass: mk('#FFD400', 0.8, 0.3),
  granite: mk('#8a8a8a', 0.15, 0.55), white: mk('#ffffff', 0, 0.4), plinth: mk('#0a0a0a', 0, 0.95),
  // flat, self-lit yellow for measurement lines, scan planes and light strips
  line: new MeshBasicMaterial({ color: '#FFD400' }),
  glow: new MeshBasicMaterial({ color: '#FFD400', transparent: true, opacity: 0.5, depthWrite: false }),
}
// Lets several copies of a model (the four services) each use their own S.* keys: { ex: 'ex2', act: 'act2' }.
export const KeyCtx = createContext(null)

export const clamp01 = (x) => Math.min(1, Math.max(0, x))
export const ease = (x) => { const t = clamp01(x); return t * t * (3 - 2 * t) }

export const Cyl = ({ r = 0.1, h = 1, p, rot, m = 'steel', seg = 32 }) => (
  <mesh position={p} rotation={rot} material={mats[m]} castShadow receiveShadow>
    <cylinderGeometry args={[r, r, h, seg]} />
  </mesh>
)
export const Box = ({ s = [1, 1, 1], p, rot, m = 'steel' }) => (
  <mesh position={p} rotation={rot} material={mats[m]} castShadow receiveShadow>
    <boxGeometry args={s} />
  </mesh>
)

// Moves its children along `dir` by S[src] * k – used for exploded views.
export function Part({ dir = [0, 1, 0], k = 1, src = 'ex', children }) {
  const r = useRef(), c = useContext(KeyCtx)
  const key = c?.ex || src
  useFrame(() => {
    const e = S[key] * k
    r.current.position.set(dir[0] * e, dir[1] * e, dir[2] * e)
  })
  return <group ref={r}>{children}</group>
}

// Instanced hex bolts + washers.
export function Bolts({ pts, s = 0.05, m = 'dark' }) {
  const a = useRef(), b = useRef()
  useLayoutEffect(() => {
    const d = new Object3D()
    pts.forEach((p, i) => {
      d.position.set(p[0], p[1], p[2]); d.updateMatrix(); a.current.setMatrixAt(i, d.matrix)
      d.position.set(p[0], p[1] - s * 0.55, p[2]); d.updateMatrix(); b.current.setMatrixAt(i, d.matrix)
    })
    a.current.instanceMatrix.needsUpdate = true
    b.current.instanceMatrix.needsUpdate = true
  }, [pts, s])
  return (
    <>
      <instancedMesh ref={a} args={[null, null, pts.length]} material={mats[m]} castShadow>
        <cylinderGeometry args={[s, s, s * 0.9, 6]} />
      </instancedMesh>
      <instancedMesh ref={b} args={[null, null, pts.length]} material={mats.steel}>
        <cylinderGeometry args={[s * 1.5, s * 1.5, s * 0.25, 24]} />
      </instancedMesh>
    </>
  )
}

// Spur gear with instanced teeth. Axis = local Z.
export function Gear({ teeth = 18, r = 0.5, w = 0.12, speed = 0, m = 'steel', holes = true, ...o }) {
  const t = useRef(), g = useRef()
  useLayoutEffect(() => {
    const d = new Object3D()
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2
      d.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); d.rotation.z = a; d.updateMatrix(); t.current.setMatrixAt(i, d.matrix)
    }
    t.current.instanceMatrix.needsUpdate = true
  }, [teeth, r])
  useFrame((_, dt) => { if (speed && !env.reduced) g.current.rotation.z += dt * speed })
  const X = [Math.PI / 2, 0, 0]
  return (
    <group {...o}>
      <group ref={g}>
        <Cyl r={r} h={w} rot={X} m={m} seg={48} />
        <instancedMesh ref={t} args={[null, null, teeth]} material={mats[m]} castShadow>
          <boxGeometry args={[r * 0.18, ((Math.PI * 2 * r) / teeth) * 0.55, w]} />
        </instancedMesh>
        <Cyl r={r * 0.3} h={w * 1.8} rot={X} m="dark" />
        {holes && [0, 1, 2, 3, 4].map((i) => (
          <Cyl key={i} r={r * 0.1} h={w * 1.1} rot={X} m="black" p={[Math.cos(i * 1.2566) * r * 0.62, Math.sin(i * 1.2566) * r * 0.62, 0]} />
        ))}
      </group>
    </group>
  )
}

// Presentation plinth: black disc + thin safety-yellow ring.
export function Pedestal({ r = 2.2 }) {
  return (
    <group>
      <Cyl r={r} h={0.06} p={[0, -0.035, 0]} m="plinth" seg={96} />
      <mesh position={[0, -0.002, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.yellow}>
        <torusGeometry args={[r, 0.02, 12, 128]} />
      </mesh>
    </group>
  )
}

export function Spin({ axis = 'z', speed = 1, children, ...o }) {
  const g = useRef()
  useFrame((_, dt) => { if (!env.reduced) g.current.rotation[axis] += dt * speed })
  return <group ref={g} {...o}>{children}</group>
}

// Runs fn(object, S.act, S) every frame – used for the per-service action (S.act goes 0 → 1 → 0).
export function Act({ fn, children }) {
  const r = useRef(), c = useContext(KeyCtx)
  const key = c?.act || 'act'
  useFrame(() => fn(r.current, S[key], S))
  return <group ref={r}>{children}</group>
}
