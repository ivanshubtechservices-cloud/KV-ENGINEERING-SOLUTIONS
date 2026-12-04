import { Component, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import { MeshStandardMaterial } from 'three'
import { S, env } from '../animations/state'
import EngineModel from './EngineModel'
import JigModels from './JigModels'
import { AboutPoints, AboutDecor, POINTS } from './AboutWorld'
import CtaMachinery from './CtaMachinery'
import { mats } from './parts'
import { SERVICES } from '../data/content'

/*
  One transparent canvas sits behind the page (the text is on top of it). Each <Anchor> follows a DOM element
  marked data-anchor="…", so every model stays inside its place in the layout on any screen size.
    gate : name of an S value – the model is hidden while it is 0 / false
    pop  : name of an S value that scales the model
    fit  : 'contain' (default) keeps the whole model inside its element
*/
function Anchor({ name, hw, hh, gate, pop, children }) {
  const g = useRef(), el = useRef(null)
  const { size, viewport } = useThree()
  useFrame(() => {
    if (!el.current?.isConnected) el.current = document.querySelector(`[data-anchor="${name}"]`)
    if (!el.current || (gate && !S[gate])) { g.current.visible = false; return }
    const r = el.current.getBoundingClientRect()
    g.current.visible = r.bottom > -120 && r.top < size.height + 120
    if (!g.current.visible) return
    const u = viewport.height / size.height // scene units per pixel at z = 0
    let scale = Math.min((r.width * u) / (2 * hw), (r.height * u) / (2 * hh))
    if (pop) scale *= S[pop]
    g.current.position.set((r.left + r.width / 2 - size.width / 2) * u, -(r.top + r.height / 2 - size.height / 2) * u, 0)
    g.current.scale.setScalar(Math.max(scale, 0.001))
  })
  return <group ref={g} visible={false}>{children}</group>
}

/*
  THE ENGINE. There is exactly one engine in the whole page. S.slot (set by the scroll triggers of each section) names the
  layout slot – an empty element marked data-engine="…" – it should fly to. Every frame the engine eases its position, size,
  orientation and exploded amount towards that slot, so it glides from Home to About, Vision, Mission, Services, Clients and
  Contact instead of being redrawn in each section.
*/
const SLOTS = {
  home:     { rot: [0, 0, 0],          ex: 0,    hw: 2.8, hh: 2.1 },
  about:    { rot: [0.04, -0.5, 0],    ex: 0.55, hw: 3.4, hh: 2.5 },
  vision:   { rot: [-0.06, 0.95, 0],   ex: 0,    hw: 2.8, hh: 2.1 },
  mission:  { rot: [0.2, -1.15, 0.03], ex: 0.18, hw: 2.8, hh: 2.1 },
  services: { rot: [0.1, 2.3, 0],      ex: 0,    hw: 2.8, hh: 2.1 },
  clients:  { rot: [0.18, 3.4, 0],     ex: 0,    hw: 2.8, hh: 2.1 },
  contact:  { rot: [0.26, 4.7, 0],     ex: 0,    hw: 2.8, hh: 2.1 },
}
const ABOUT_LABELS = ['Experience', 'Clients', 'Projects', 'Precision', 'Commitment']

function TravelEngine({ about, onAboutPick, portal }) {
  const g = useRef(), rotG = useRef(), zoomG = useRef(), decor = useRef(), scan = useRef()
  const els = useRef({}), cur = useRef(null), aboutRef = useRef(about)
  aboutRef.current = about
  const { size, viewport } = useThree()

  useFrame(({ clock }, dt) => {
    if (!S.live) { g.current.visible = false; return }
    const name = SLOTS[S.slot] ? S.slot : 'home', slot = SLOTS[name]
    if (!els.current[name]?.isConnected) els.current[name] = document.querySelector(`[data-engine="${name}"]`)
    const el = els.current[name]
    const c = cur.current || (cur.current = { x: 0, y: 0, s: 0.001, rx: 0, ry: 0, rz: 0, ex: 0, dec: 0, zx: 0, zy: 0, zs: 1, init: false })
    if (el) {
      const r = el.getBoundingClientRect(), u = viewport.height / size.height
      c.tx = (r.left + r.width / 2 - size.width / 2) * u
      c.ty = -(r.top + r.height / 2 - size.height / 2) * u
      c.ts = Math.max(Math.min((r.width * u) / (2 * slot.hw), (r.height * u) / (2 * slot.hh)), 0.001)
    }
    if (c.tx === undefined) { g.current.visible = false; return }
    if (!c.init) { Object.assign(c, { x: c.tx, y: c.ty, s: c.ts, init: true }) }
    const k = env.reduced ? 1 : 1 - Math.exp(-2.8 * dt)
    c.x += (c.tx - c.x) * k; c.y += (c.ty - c.y) * k; c.s += (c.ts - c.s) * k
    c.rx += (slot.rot[0] - c.rx) * k; c.ry += (slot.rot[1] - c.ry) * k; c.rz += (slot.rot[2] - c.rz) * k
    c.ex += (slot.ex - c.ex) * k
    S.tex = c.ex
    const bob = env.reduced ? 0 : Math.sin(clock.elapsedTime * 0.8) * 0.03
    g.current.visible = true
    g.current.position.set(c.x, c.y + bob, 0)
    g.current.scale.setScalar(c.s * S.eIn)
    rotG.current.rotation.set(c.rx, c.ry + S.eyaw, c.rz)

    // About: the structure slides and grows so the chosen point comes towards the viewer.
    const a = aboutRef.current, onAbout = name === 'about' && a.inView
    const p = onAbout && a.i >= 0 ? POINTS[a.i] : null
    const kz = env.reduced ? 1 : 1 - Math.exp(-3 * dt)
    c.zx += ((p ? -p[0] * 0.62 : 0) - c.zx) * kz
    c.zy += ((p ? -p[1] * 0.55 : 0) - c.zy) * kz
    c.zs += ((p ? 1.35 : 1) - c.zs) * kz
    zoomG.current.position.set(c.zx * c.zs, c.zy * c.zs, 0)
    zoomG.current.scale.setScalar(c.zs)
    c.dec += ((name === 'about' ? 1 : 0) - c.dec) * k
    decor.current.visible = c.dec > 0.03
    decor.current.scale.setScalar(Math.max(c.dec, 0.001))
    if (scan.current) scan.current.position.x = env.reduced ? 0 : Math.sin(clock.elapsedTime * 0.7) * 2.2
  })

  return (
    <group ref={g} visible={false}>
      <group ref={zoomG}>
        <group ref={rotG}>
          <group position={[0, 0.1, 0]}>
            <EngineModel src="tex" sway={0.3}>
              <AboutPoints about={about} labels={ABOUT_LABELS} onPick={onAboutPick} portal={portal} scan={scan} />
            </EngineModel>
          </group>
        </group>
        <ContactShadows position={[0, -1.15, 0]} opacity={0.65} scale={8} blur={2.6} far={2.6} resolution={256} color="#000000" />
        <group ref={decor} visible={false}><AboutDecor /></group>
      </group>
    </group>
  )
}

// Eases each service model towards "selected" (assembled, larger, working) or "resting" (slightly apart, smaller).
function ServiceDriver() {
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-4 * dt)
    for (let i = 0; i < 4; i++) {
      const on = S.svcOn === i
      S['ex' + i] += ((on ? 0 : 0.3) - S['ex' + i]) * k
      S['sc' + i] += ((on ? 1.08 : 0.8) - S['sc' + i]) * k
      S['act' + i] += ((on ? 1 : 0) - S['act' + i]) * k * 0.6
      S['sp' + i] += (S['spt' + i] - S['sp' + i]) * (1 - Math.exp(-3 * dt))
    }
  })
  return null
}

/*
  HOME – the small yellow metallic ball. It is NOT part of the engine. It is placed every frame on the measured
  position of the empty target element that stands where the dot of an "I" belongs (data-ball-target), so it lands
  on the real rendered text at every screen size. Flight values (S.bf …) are driven by one GSAP timeline in Hero.jsx.
*/
const ballMat = new MeshStandardMaterial({ color: '#FFD400', metalness: 0.95, roughness: 0.2, envMapIntensity: 1.5 })
function BallRig() {
  const g = useRef(), spin = useRef(), tgt = useRef(null)
  const { size, viewport } = useThree()
  useFrame(() => {
    if (!tgt.current?.isConnected) tgt.current = document.querySelector('[data-ball-target]')
    const el = tgt.current
    if (!el || !S.ballLive) { g.current.visible = false; return }
    const r = el.getBoundingClientRect()
    g.current.visible = r.bottom > -400 && r.top < size.height + 200
    if (!g.current.visible) return
    const u = viewport.height / size.height, d = r.width
    const px = r.left + r.width / 2 + S.bdx * S.bf
    const py = r.top + r.height / 2 + S.bdy * S.bf - S.bbounce * d * 1.1
    const rad = (d / 2) * u * (1 + 1.6 * S.bs)
    g.current.position.set((px - size.width / 2) * u, -(py - size.height / 2) * u, 0.3)
    g.current.scale.set(rad * (1 + 0.2 * S.bsquash), rad * (1 - 0.3 * S.bsquash), rad * (1 + 0.2 * S.bsquash))
    spin.current.rotation.set(S.bspin * 0.6, S.bspin, S.bspin * 0.25)
  })
  return (
    <group ref={g} visible={false}>
      <group ref={spin}>
        <mesh material={ballMat}><sphereGeometry args={[1, 48, 32]} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.black}><torusGeometry args={[1.0, 0.035, 8, 64]} /></mesh>
      </group>
    </group>
  )
}

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFail?.() }
  render() { return this.state.failed ? null : this.props.children }
}

export default function Scene({ onUp, onFail, service, about, onAboutPick, portal }) {
  const [dpr, setDpr] = useState(env.mobile ? [1, 1.5] : [1, 2])
  return (
    <div className="scene" aria-hidden="true">
      <Boundary onFail={onFail}>
        <Canvas dpr={dpr} flat
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          camera={{ fov: 35, position: [0, 0, 12], near: 0.1, far: 100 }}
          onCreated={onUp}>
          <PerformanceMonitor onDecline={() => setDpr([1, 1])} />
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 8, 6]} intensity={1.4} />
          <directionalLight position={[-6, 3, -4]} intensity={0.9} color="#cfe0ff" />
          <pointLight position={[-6, 1, 4]} intensity={14} color="#FFD400" distance={16} />
          <pointLight position={[6, -2, 3]} intensity={6} color="#ffffff" distance={14} />
          <Environment resolution={128}>
            <Lightformer form="rect" intensity={2.4} position={[0, 5, 3]} scale={[12, 4, 1]} />
            <Lightformer form="rect" intensity={1.5} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
            <Lightformer form="rect" intensity={1.2} position={[6, 0, -3]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} />
            <Lightformer form="rect" intensity={1.6} position={[0, -3, 4]} scale={[10, 1.5, 1]} />
          </Environment>

          <TravelEngine about={about} onAboutPick={onAboutPick} portal={portal} />
          <BallRig />
          <ServiceDriver />

          {SERVICES.map((s, i) => (
            <Anchor key={s.id} name={'svc' + i} hw={2.05} hh={1.8} pop={'sc' + i}>
              <JigModels n={i} model={s.models[0]} hotspots={service.inView && service.i === i && !env.mobile} portal={portal} />
            </Anchor>
          ))}

          <Anchor name="ctabg" hw={7} hh={3}><CtaMachinery /></Anchor>
        </Canvas>
      </Boundary>
    </div>
  )
}
