import { useContext, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { S, env } from '../animations/state'
import { Cyl, Box, Part, Bolts, Gear, KeyCtx, mats } from './parts'

const XS = [-0.9, -0.3, 0.3, 0.9]
const HEAD_BOLTS = [-1.2, -0.6, 0, 0.6, 1.2].flatMap((x) => [[x, 1.14, 0.43], [x, 1.14, -0.43]])
const RIBS = [-1.2, -0.6, 0, 0.6, 1.2]

function Piston({ x, ph, src }) {
  const r = useRef()
  useFrame(({ clock }) => {
    r.current.position.y = env.reduced ? 0 : Math.sin(clock.elapsedTime * 1.6 + ph) * 0.07 * (1 - S[src])
  })
  return (
    <Part src={src} dir={[0, 0.7, 2.0]}>
      <group position={[x, 0.52, 0]}>
        <group ref={r}>
          <Cyl r={0.22} h={0.32} />
          {[0.1, 0.03, -0.04].map((y) => <Cyl key={y} r={0.226} h={0.025} p={[0, y, 0]} m="dark" />)}
          <Cyl r={0.05} h={0.55} p={[0, -0.4, 0]} m="dark" />
        </group>
      </group>
    </Part>
  )
}

// src: which S.* value drives the exploded view. yaw: extra turn. sway: size of the idle swing (radians).
export default function EngineModel({ src: srcProp = 'ex', yaw = 0, sway = 0.22, children }) {
  const g = useRef(), crank = useRef(), fly = useRef(), kc = useContext(KeyCtx)
  const src = kc?.ex || srcProp
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    g.current.rotation.set(0.18 + S.my * 0.06, 0.6 + yaw + (env.reduced ? 0 : Math.sin(t * 0.3) * sway) + S.mx * 0.18, 0)
    if (!env.reduced) crank.current.rotation.x += dt * 1.2
    fly.current.position.set(1.75 + S[src] * 0.6, 0, 0)
  })
  return (
    <group ref={g}>
      <RoundedBox args={[2.7, 0.9, 1.1]} radius={0.06} smoothness={3} material={mats.steel} castShadow receiveShadow />
      {RIBS.map((x) => <Box key={x} s={[0.05, 0.7, 0.06]} p={[x, 0, 0.58]} m="dark" />)}
      {XS.map((x) => <Cyl key={x} r={0.29} h={0.5} p={[x, 0.62, 0]} m="dark" />)}
      <Part src={src} dir={[0, 1.6, 0]}>
        <RoundedBox args={[2.7, 0.3, 1.1]} radius={0.04} smoothness={3} position={[0, 0.95, 0]} material={mats.steel} castShadow />
        <Bolts pts={HEAD_BOLTS} s={0.05} />
      </Part>
      <Part src={src} dir={[0, 2.7, 0]}>
        <RoundedBox args={[2.4, 0.22, 0.8]} radius={0.05} smoothness={3} position={[0, 1.26, 0]} material={mats.accent} castShadow />
        {XS.map((x) => <Cyl key={x} r={0.12} h={0.06} p={[x, 1.4, 0]} m="yellow" />)}
      </Part>
      {/* spark plugs, exhaust manifold and oil filter: small details that make the silhouette read as a real engine */}
      <Part src={src} dir={[0, 3.3, 0.6]}>
        {XS.map((x) => <group key={x} position={[x, 1.5, 0.3]}><Cyl r={0.045} h={0.3} m="white" /><Cyl r={0.06} h={0.07} p={[0, 0.17, 0]} m="dark" seg={6} /><Cyl r={0.022} h={0.14} p={[0, 0.27, 0]} m="steel" /></group>)}
      </Part>
      <Part src={src} dir={[0, 0.4, 2.6]}>
        <Cyl r={0.085} h={2.2} rot={[0, 0, Math.PI / 2]} p={[0, 0.55, 0.78]} m="dark" />
        {XS.map((x) => <Cyl key={x} r={0.07} h={0.34} p={[x, 0.62, 0.62]} rot={[Math.PI / 2.4, 0, 0]} m="dark" />)}
        <Cyl r={0.13} h={0.5} rot={[Math.PI / 2, 0, 0]} p={[1.15, 0.5, 1.0]} m="dark" />
      </Part>
      <Part src={src} dir={[0.9, -0.8, 1.8]}>
        <Cyl r={0.16} h={0.38} p={[0.95, -0.25, 0.7]} rot={[Math.PI / 2, 0, 0]} m="accent" />
        <Cyl r={0.17} h={0.04} p={[0.95, -0.25, 0.9]} rot={[Math.PI / 2, 0, 0]} m="black" />
      </Part>
      {XS.map((x, i) => <Piston key={x} src={src} x={x} ph={i * 1.57} />)}
      <Part src={src} dir={[0, -1.3, 0]}>
        <group ref={crank}>
          <Cyl r={0.09} h={3.3} rot={[0, 0, Math.PI / 2]} m="dark" />
          {XS.map((x, i) => <Box key={x} s={[0.16, 0.34, 0.5]} p={[x, i % 2 ? 0.13 : -0.13, 0]} m="steel" />)}
        </group>
        {[-1.2, -0.6, 0, 0.6, 1.2].map((x) => <Cyl key={x} r={0.2} h={0.1} rot={[0, 0, Math.PI / 2]} p={[x, 0, 0]} m="dark" />)}
      </Part>
      <Part src={src} dir={[0, -2.2, 0]}>
        <RoundedBox args={[2.4, 0.32, 0.95]} radius={0.05} smoothness={3} position={[0, -0.64, 0]} material={mats.dark} castShadow />
        <Cyl r={0.06} h={0.1} p={[0.6, -0.84, 0]} m="yellow" />
      </Part>
      <Part src={src} dir={[0, 0.9, -2.1]}>
        <Cyl r={0.1} h={2.4} rot={[0, 0, Math.PI / 2]} p={[0, 0.75, -0.7]} m="steel" />
        {XS.map((x) => <Cyl key={x} r={0.065} h={0.5} p={[x, 0.78, -0.45]} rot={[0.5, 0, 0]} m="steel" />)}
      </Part>
      <Part src={src} dir={[-1.7, 0, 0]}>
        <Gear teeth={24} r={0.42} w={0.1} speed={0.9} position={[-1.8, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
        <Gear teeth={12} r={0.21} w={0.1} speed={-1.8} position={[-1.8, 0.64, 0]} rotation={[0, Math.PI / 2, 0]} m="yellow" holes={false} />
      </Part>
      <group ref={fly}>
        <Gear teeth={34} r={0.62} w={0.16} speed={0.6} rotation={[0, Math.PI / 2, 0]} />
      </group>
      {children}
    </group>
  )
}
