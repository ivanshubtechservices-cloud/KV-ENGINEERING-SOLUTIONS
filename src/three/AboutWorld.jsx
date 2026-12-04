import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { env } from '../animations/state'
import { Cyl, Box, Gear, Spin, mats } from './parts'

// Connection points in the engine's own coordinates (they turn with the engine). One per company highlight.
export const POINTS = [
  [-2.25, 0.05, 0.55],   // 1 Experience  – the timing gear
  [0.35, 2.35, 0.5],     // 2 Clients     – the cover plate
  [0.3, 0.95, 0.95],     // 3 Projects    – the pistons
  [1.2, -0.95, 0.9],     // 4 Precision   – the crankshaft (the scan plane passes through it)
  [2.15, 0.15, 0.65],    // 5 Commitment  – the flywheel
]

function Point({ p, n, label, active, onPick, portal }) {
  return (
    <Html position={p} center portal={portal} zIndexRange={[20, 0]}>
      <button type="button" className={'bp-pt' + (active ? ' on' : '')} aria-label={label} aria-pressed={active} onClick={() => onPick(n)}>
        <i /><b>{n + 1}</b>
      </button>
    </Html>
  )
}

// Rendered INSIDE the travelling engine (so it turns with it): the scanning plane and the five clickable points.
export function AboutPoints({ about, labels, onPick, portal, scan }) {
  return (
    <>
      <group ref={scan}>
        <Box s={[0.02, 2.6, 1.7]} p={[0, 0.5, 0]} m="glow" />
        <Box s={[0.03, 0.03, 1.7]} p={[0, 1.8, 0]} m="line" />
      </group>
      {about.inView && POINTS.map((p, n) => <Point key={n} p={p} n={n} label={labels[n]} active={about.i === n} onPick={onPick} portal={portal} />)}
    </>
  )
}

// The About set dressing around the engine: blueprint floor rings, measurement line and floating precision components.
export function AboutDecor() {
  const orbit = useRef()
  useFrame(({ clock }) => { if (orbit.current && !env.reduced) orbit.current.rotation.y = clock.elapsedTime * 0.18 })
  return (
    <group>
      <group position={[0, -1.35, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.line}><torusGeometry args={[3.2, 0.012, 8, 128]} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.line}><torusGeometry args={[2.7, 0.008, 8, 128]} /></mesh>
        {Array.from({ length: 36 }).map((_, i) => {
          const a = (i / 36) * Math.PI * 2
          return <Box key={i} s={[0.012, 0.012, i % 3 ? 0.12 : 0.26]} p={[Math.cos(a) * 3.2, 0, Math.sin(a) * 3.2]} rot={[0, -a, 0]} m="line" />
        })}
        <Box s={[5.4, 0.012, 0.012]} p={[0, 0, 2.0]} m="line" />
        {[-2.7, 2.7].map((x) => <Box key={x} s={[0.012, 0.012, 0.3]} p={[x, 0, 2.0]} m="line" />)}
      </group>
      <group ref={orbit}>
        <Spin axis="y" speed={0.9} position={[3.1, 1.2, 0]}><Gear teeth={16} r={0.26} w={0.07} speed={1} m="yellow" holes={false} /></Spin>
        <group position={[-3.0, 1.55, 0.6]} rotation={[0.5, 0.4, 0]}><Cyl r={0.13} h={0.3} seg={6} m="steel" /><Cyl r={0.05} h={0.5} p={[0, -0.3, 0]} m="dark" /></group>
        <group position={[0.4, 2.7, -2.7]}><Cyl r={0.24} h={0.1} rot={[Math.PI / 2, 0, 0]} m="steel" /><Cyl r={0.12} h={0.12} rot={[Math.PI / 2, 0, 0]} m="black" /></group>
        <group position={[-1.4, -0.4, 3.0]} rotation={[0.3, 0, 0.6]}><Box s={[0.3, 0.3, 0.3]} m="accent" /></group>
      </group>
    </group>
  )
}
