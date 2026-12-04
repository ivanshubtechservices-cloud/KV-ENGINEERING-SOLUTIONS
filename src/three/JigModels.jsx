import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, RoundedBox } from '@react-three/drei'
import { S, env } from '../animations/state'
import { Cyl, Box, Part, Bolts, Gear, Act, KeyCtx, mats } from './parts'
import EngineModel from './EngineModel'
import { JIGS, INDUSTRIAL_HOT } from '../data/content'

const J = 'jigEx'
const X90 = [Math.PI / 2, 0, 0], Z90 = [0, 0, Math.PI / 2]
const cornerBolts = (w, d) => [[-w / 2 + 0.2, 0.1, -d / 2 + 0.2], [w / 2 - 0.2, 0.1, -d / 2 + 0.2], [-w / 2 + 0.2, 0.1, d / 2 - 0.2], [w / 2 - 0.2, 0.1, d / 2 - 0.2]]
const B24 = cornerBolts(2.4, 1.7), B22 = cornerBolts(2.2, 1.6), B26 = cornerBolts(2.6, 1.4)
const Plate = ({ w, d, pts }) => (
  <>
    <RoundedBox args={[w, 0.14, d]} radius={0.02} smoothness={2} material={mats.steel} castShadow receiveShadow />
    <Bolts pts={pts} s={0.05} />
  </>
)
const P = (dir, children, key) => <Part key={key} src={J} dir={dir}>{children}</Part>

const Drill = () => (
  <group>
    <Plate w={2.4} d={1.7} pts={B24} />
    <Box s={[0.14, 0.9, 1.1]} p={[-0.8, 0.52, 0]} m="dark" /><Box s={[0.14, 0.9, 1.1]} p={[0.8, 0.52, 0]} m="dark" />
    {P([0, 1.3, 0], <>
      <Box s={[1.74, 0.14, 1.2]} p={[0, 1.04, 0]} />
      {[[-0.4, -0.3], [0.4, -0.3], [-0.4, 0.3], [0.4, 0.3]].map(([x, z], i) => (
        <group key={i} position={[x, 1.14, z]}><Cyl r={0.1} h={0.4} m="brass" /><Cyl r={0.05} h={0.42} m="black" /></group>
      ))}
    </>)}
    {P([0, 0.5, 0], <Box s={[1.2, 0.4, 0.9]} p={[0, 0.34, 0]} m="accent" />)}
    {P([1.4, 0.3, 0], <><Box s={[0.3, 0.12, 0.5]} p={[1.05, 0.22, 0]} m="yellow" /><Cyl r={0.05} h={0.5} p={[1.05, 0.45, 0]} m="dark" /></>)}
    <Cyl r={0.05} h={0.3} p={[-0.45, 0.2, 0.55]} m="brass" /><Cyl r={0.05} h={0.3} p={[0.45, 0.2, -0.55]} m="brass" />
    {/* precision positioning: the drill bit descends through a bushing while the bushing is highlighted */}
    <Act fn={(o, a) => { o.position.y = 1.7 - 1.0 * a }}>
      <group position={[-0.4, 0, -0.3]}><Cyl r={0.035} h={1.0} m="yellow" /><Cyl r={0.09} h={0.3} p={[0, 0.65, 0]} m="dark" /></group>
    </Act>
    <Act fn={(o, a) => { o.scale.setScalar(0.001 + a); o.position.y = 1.3 }}>
      <mesh position={[-0.4, 0, -0.3]} rotation={[Math.PI / 2, 0, 0]} material={mats.line}><torusGeometry args={[0.2, 0.012, 8, 40]} /></mesh>
    </Act>
  </group>
)
const Pts9 = [-0.6, 0, 0.6].flatMap((x) => [-0.4, 0, 0.4].map((z) => [x, z]))
const PlateJig = () => (
  <group>
    <Plate w={2.2} d={1.6} pts={B22} />
    {Pts9.map(([x, z], i) => <Cyl key={i} r={0.08} h={0.16} p={[x, 0.01, z]} m="black" />)}
    <Cyl r={0.06} h={0.35} p={[-0.7, 0.25, -0.4]} m="brass" /><Cyl r={0.06} h={0.35} p={[0.7, 0.25, 0.4]} m="brass" />
    {P([0, 0.9, 0], <>
      <Box s={[1.8, 0.1, 1.2]} p={[0, 0.3, 0]} m="dark" />
      {Pts9.map(([x, z], i) => <Cyl key={i} r={0.07} h={0.12} p={[x, 0.3, z]} m="black" />)}
    </>)}
    {P([0, 1.6, 0], <Box s={[1.4, 0.06, 0.9]} p={[0, 0.42, 0]} m="accent" />)}
    {[-1, 1].map((s) => P([s * 1.2, 0.3, 0], <group key={s}><Box s={[0.35, 0.16, 0.3]} p={[s * 1.0, 0.22, 0]} m="yellow" /><Cyl r={0.04} h={0.4} p={[s * 1.0, 0.42, 0]} m="dark" /></group>, s))}
  </group>
)
const Mill = () => (
  <group>
    <Box s={[2.6, 0.3, 1.4]} p={[0, 0.02, 0]} m="steel" />
    <Bolts pts={B26.map((p) => [p[0], 0.2, p[2]])} s={0.06} />
    <Box s={[0.35, 0.55, 1.2]} p={[-0.9, 0.44, 0]} m="dark" />
    <Act fn={(o, a) => { o.position.x = -0.22 * a }}>
      {P([1.4, 0, 0], <Box s={[0.35, 0.55, 1.2]} p={[0.4, 0.44, 0]} />)}
      {P([1.9, 0, 0], <><Cyl r={0.06} h={1.4} rot={Z90} p={[1.1, 0.4, 0]} m="dark" /><Cyl r={0.04} h={0.5} rot={X90} p={[1.85, 0.4, 0]} m="yellow" /></>)}
      <Act fn={(o, a) => { o.scale.y = 0.001 + a }}><Box s={[0.02, 0.4, 0.95]} p={[0.215, 0.44, 0]} m="glow" /></Act>
    </Act>
    <Act fn={(o, a) => { o.scale.y = 0.001 + a }}><Box s={[0.02, 0.4, 0.95]} p={[-0.725, 0.44, 0]} m="glow" /></Act>
    {P([0, 1, 0], <Box s={[0.5, 0.4, 0.8]} p={[-0.25, 0.5, 0]} m="accent" />)}
    <Box s={[2.2, 0.04, 0.12]} p={[0, 0.19, 0.45]} m="black" /><Box s={[2.2, 0.04, 0.12]} p={[0, 0.19, -0.45]} m="black" />
  </group>
)
const Weld = () => (
  <group>
    {[-0.8, 0.8].map((z) => <Box key={z} s={[2.6, 0.14, 0.14]} p={[0, 0, z]} />)}
    {[-1.3, 1.3].map((x) => <Box key={x} s={[0.14, 0.14, 1.74]} p={[x, 0, 0]} />)}
    <Box s={[2.6, 0.1, 0.1]} p={[0, 0.02, 0]} m="dark" />
    {[-0.9, 0, 0.9].map((x) => <Box key={x} s={[0.16, 0.9, 0.16]} p={[x, 0.5, -0.8]} m="dark" />)}
    {[-0.6, 0.6].map((x) => P([0, 0.5, 0.8], <group key={x}><Cyl r={0.1} h={0.5} rot={X90} p={[x, 0.75, 0.45]} m="yellow" /><Cyl r={0.035} h={0.4} rot={X90} p={[x, 0.75, 0.1]} m="steel" /></group>, x))}
    {P([0, 1.1, 0], <><Box s={[1.6, 0.05, 0.7]} p={[0, 0.38, 0.2]} m="accent" /><Box s={[1.6, 0.7, 0.05]} p={[0, 0.72, -0.15]} m="accent" /></>)}
  </group>
)
const Assembly = () => (
  <group>
    <Plate w={2.4} d={1.8} pts={cornerBolts(2.4, 1.8)} />
    <Box s={[1.3, 0.35, 1.0]} p={[0, 0.24, 0]} m="dark" />
    {[[-0.4, -0.3], [0.4, -0.3], [-0.4, 0.3], [0.4, 0.3]].map(([x, z], i) => <Cyl key={i} r={0.07} h={0.05} p={[x, 0.43, z]} m="brass" />)}
    {P([0, 1.2, 0], <><Cyl r={0.42} h={0.35} p={[0, 0.62, 0]} m="accent" /><Cyl r={0.2} h={0.37} p={[0, 0.62, 0]} m="black" /></>)}
    {P([0, 2.1, 0], <Cyl r={0.19} h={0.22} p={[0, 0.62, 0]} />)}
    {[-1, 1].map((s) => P([s * 1.2, 0.2, 0], <group key={s}><Box s={[0.3, 0.3, 0.5]} p={[s * 0.95, 0.3, 0]} m="yellow" /><Box s={[0.12, 0.5, 0.5]} p={[s * 0.75, 0.4, 0]} m="steel" /></group>, s))}
  </group>
)
const Custom = () => (
  <group>
    <Plate w={2.2} d={1.8} pts={cornerBolts(2.2, 1.8)} />
    <Box s={[0.8, 1.4, 0.8]} p={[0, 0.84, 0]} m="dark" />
    {[[0.45, 0], [-0.45, 0]].map(([x], i) => <Box key={i} s={[0.1, 0.5, 0.5]} p={[x, 0.8, 0]} />)}
    {P([0, 1.4, 0], <Gear teeth={28} r={0.55} w={0.12} speed={0.5} position={[0, 1.65, 0]} rotation={X90} />)}
    {P([1.5, 0.2, 0], <Act fn={(o, a) => { o.rotation.x = a * Math.PI * 2 }}><Cyl r={0.05} h={1.2} rot={Z90} p={[1.2, 0.5, 0]} m="dark" /><Box s={[0.12, 0.5, 0.12]} p={[0.7, 0.3, 0]} m="yellow" /></Act>)}
    {P([-1.5, 0.5, 0], <Act fn={(o, a) => { o.rotation.y = -a * Math.PI * 2 }}><Box s={[0.5, 0.4, 0.5]} p={[-0.95, 0.34, 0.1]} m="accent" /></Act>)}
  </group>
)
// Industrial engineering solutions: a complete working assembly – engine, geared drive and a base frame.
const Industrial = () => (
  <group scale={0.62} position={[0.25, 0.05, 0]}>
    <Box s={[5.6, 0.2, 2.2]} p={[0, -0.95, 0]} m="dark" />
    <Box s={[5.6, 0.04, 0.12]} p={[0, -0.82, 1.0]} m="yellow" />
    <Bolts pts={[[-2.6, -0.8, 0.9], [2.6, -0.8, 0.9], [-2.6, -0.8, -0.9], [2.6, -0.8, -0.9]]} s={0.09} />
    <EngineModel src="jigEx" sway={0.1} />
    <Act fn={(o, a) => { o.position.y = a * 0.25 }}>
      <Gear teeth={30} r={0.55} w={0.14} speed={-0.7} position={[-3.0, 0.1, 0]} rotation={[0, Math.PI / 2, 0]} m="accent" />
    </Act>
  </group>
)
const MODELS = [Drill, PlateJig, Mill, Weld, Assembly, Custom]
const HOTS = (i) => (i === 'industrial' ? INDUSTRIAL_HOT : JIGS[i].hot)

function Hot({ p, t, d, portal }) {
  const [open, setOpen] = useState(false)
  return (
    <Html position={p} center portal={portal} zIndexRange={[20, 0]}>
      <button type="button" className="hot" aria-label={t} aria-expanded={open} onClick={() => setOpen(!open)}><i /></button>
      {open && <div className="hot-card"><b>{t}</b><p>{d}</p></div>}
    </Html>
  )
}

/*
  One service model. `n` (0–3) selects its own S.* keys (ex{n}, act{n}, sp{n}) so the four models animate independently:
  the selected one assembles, turns and performs its action; the others rest slightly apart.
  `model` picks the geometry (an index into MODELS, or 'industrial'). Position and size come from the layout anchor around it.
*/
export default function JigModels({ n = 0, model = 0, hotspots = false, portal }) {
  const g = useRef()
  const spin = useRef(0)
  useFrame((_, dt) => {
    if (!env.reduced) spin.current += dt * (S.svcOn === n ? 0.35 : 0.2)
    g.current.rotation.y = 0.5 + Math.sin(spin.current) * 0.6 + S['sp' + n] + S.mx * 0.3
  })
  const M = model === 'industrial' ? Industrial : MODELS[model]
  return (
    <KeyCtx.Provider value={{ ex: 'ex' + n, act: 'act' + n }}>
      <group rotation={[0.38, 0, 0]}>
        <group position={[0, -0.55, 0]}>
          <group ref={g}>
            <M />
            {hotspots && HOTS(model).map((h) => <Hot key={model + h.t} portal={portal} {...h} />)}
          </group>
        </group>
      </group>
    </KeyCtx.Provider>
  )
}
