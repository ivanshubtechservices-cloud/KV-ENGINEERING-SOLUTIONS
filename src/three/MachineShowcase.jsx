import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { env } from '../animations/state'
import { Cyl, Box, Spin, Pedestal } from './parts'

const X90 = [Math.PI / 2, 0, 0], Z90 = [0, 0, Math.PI / 2]

// All machines are ILLUSTRATIVE generic models – not the company's actual equipment.
const CNC = () => (
  <group>
    <Box s={[2.4, 0.3, 1.6]} p={[0, 0.15, 0]} m="dark" /><Box s={[1.6, 0.12, 1]} p={[0, 0.46, 0.1]} />
    <Box s={[0.7, 1.9, 0.6]} p={[0, 1.25, -0.75]} m="steel" /><Box s={[0.8, 0.6, 0.8]} p={[0, 1.95, -0.4]} m="accent" />
    <Cyl r={0.12} h={0.6} p={[0, 1.4, -0.3]} m="dark" /><Cyl r={0.04} h={0.4} p={[0, 1.0, -0.3]} m="black" />
    {[[-1.15, 0.75], [1.15, 0.75], [-1.15, -0.75], [1.15, -0.75]].map(([x, z], i) => <Box key={i} s={[0.06, 2.2, 0.06]} p={[x, 1.4, z]} m="yellow" />)}
    <Box s={[2.4, 0.06, 1.6]} p={[0, 2.5, 0]} m="yellow" />
  </group>
)
const Lathe = () => (
  <group>
    <Box s={[3, 0.25, 0.7]} p={[0, 0.7, 0]} m="dark" />
    <Box s={[0.4, 0.7, 0.6]} p={[-1.2, 0.35, 0]} /><Box s={[0.4, 0.7, 0.6]} p={[1.2, 0.35, 0]} />
    <Box s={[0.9, 0.8, 0.7]} p={[-1.05, 1.25, 0]} m="accent" />
    <Cyl r={0.36} h={0.2} rot={Z90} p={[-0.5, 1.3, 0]} />
    {[0, 1, 2].map((i) => <Box key={i} s={[0.16, 0.18, 0.12]} p={[-0.38, 1.3 + Math.sin(i * 2.09) * 0.3, Math.cos(i * 2.09) * 0.3]} m="dark" />)}
    <Cyl r={0.09} h={0.8} rot={Z90} p={[0.9, 1.3, 0]} m="steel" /><Box s={[0.5, 0.6, 0.5]} p={[1.1, 1.0, 0]} m="dark" />
    <Box s={[0.6, 0.3, 0.95]} p={[0.1, 0.97, 0]} m="yellow" /><Box s={[0.15, 0.3, 0.15]} p={[0.1, 1.25, 0.2]} m="black" />
  </group>
)
const Drill = () => (
  <group>
    <Box s={[1.4, 0.15, 1]} p={[0, 0.08, 0]} m="dark" /><Cyl r={0.1} h={2.6} p={[0, 1.4, -0.3]} />
    <Box s={[1, 0.08, 0.7]} p={[0, 0.8, 0.05]} /><Box s={[0.8, 0.5, 0.6]} p={[0, 2.3, -0.05]} m="accent" />
    <Cyl r={0.06} h={0.7} p={[0, 1.8, 0.05]} m="dark" /><Cyl r={0.11} h={0.15} p={[0, 1.4, 0.05]} m="black" />
    {[0, 1, 2].map((i) => <Cyl key={i} r={0.02} h={0.45} rot={[0, 0, i * 2.09]} p={[0.35, 2.05, 0.3]} m="yellow" />)}
  </group>
)
const Grinder = () => (
  <group>
    <Box s={[2.4, 0.5, 1.2]} p={[0, 0.25, 0]} m="dark" /><Box s={[1.8, 0.12, 0.7]} p={[0, 0.56, 0.1]} />
    <Box s={[0.5, 1.4, 0.5]} p={[0.9, 1.2, -0.35]} m="accent" /><Box s={[1.4, 0.4, 0.5]} p={[0.2, 1.85, -0.2]} m="steel" />
    <Spin axis="z" speed={5} position={[-0.3, 1.25, 0.1]}><Cyl r={0.45} h={0.12} rot={X90} m="yellow" /></Spin>
  </group>
)
const Band = () => (
  <group>
    <Box s={[1.2, 0.2, 0.9]} p={[0, 0.1, 0]} m="dark" /><Box s={[0.18, 2.2, 0.4]} p={[-0.6, 1.2, 0]} m="accent" />
    <Spin axis="z" speed={1.5} position={[0, 2, 0.25]}><Cyl r={0.6} h={0.1} rot={X90} m="steel" /></Spin>
    <Spin axis="z" speed={1.5} position={[0, 0.7, 0.25]}><Cyl r={0.6} h={0.1} rot={X90} m="steel" /></Spin>
    <Box s={[0.03, 1.3, 0.04]} p={[0.6, 1.35, 0.25]} m="black" /><Box s={[1.2, 0.08, 0.9]} p={[0.1, 1.05, 0.1]} />
  </group>
)
const Weldst = () => (
  <group>
    <Box s={[2.4, 0.1, 1.4]} p={[0, 0.9, 0]} />
    {[[-1, 0.6], [1, 0.6], [-1, -0.6], [1, -0.6]].map(([x, z], i) => <Cyl key={i} r={0.05} h={0.9} p={[x, 0.45, z]} m="dark" />)}
    {[-0.6, 0, 0.6].flatMap((x) => [-0.4, 0, 0.4].map((z) => [x, z])).map(([x, z], i) => <Cyl key={i} r={0.04} h={0.11} p={[x, 0.9, z]} m="black" />)}
    <Box s={[0.7, 0.35, 0.5]} p={[-0.3, 1.14, 0]} m="accent" />
    <Cyl r={0.04} h={1.2} rot={[0, 0, 0.9]} p={[0.8, 1.5, 0.1]} m="yellow" /><Cyl r={0.07} h={0.2} rot={[0, 0, 0.9]} p={[1.1, 1.95, 0.1]} m="dark" />
  </group>
)
const CMM = () => (
  <group>
    <Box s={[2.2, 0.3, 1.6]} p={[0, 0.15, 0]} m="granite" />
    <Box s={[0.2, 1.2, 0.2]} p={[-0.9, 0.9, 0]} m="dark" /><Box s={[0.2, 1.2, 0.2]} p={[0.9, 0.9, 0]} m="dark" />
    <Box s={[2.0, 0.2, 0.25]} p={[0, 1.55, 0]} m="accent" /><Box s={[0.3, 0.4, 0.3]} p={[0.2, 1.35, 0]} />
    <Cyl r={0.05} h={0.8} p={[0.2, 0.85, 0]} m="dark" /><mesh position={[0.2, 0.42, 0]}><sphereGeometry args={[0.07, 24, 24]} /><meshStandardMaterial color="#FFD400" metalness={1} roughness={0.2} /></mesh>
    <Box s={[0.7, 0.3, 0.5]} p={[0.2, 0.45, 0.1]} m="steel" />
  </group>
)
const MACHINES = [CNC, Lathe, Drill, Grinder, Band, Weldst, CMM]

// Preserved from the previous Infrastructure section. Not mounted in the four-section site.
export default function MachineShowcase({ index = 0 }) {
  const g = useRef()
  useFrame((_, dt) => { if (!env.reduced) g.current.rotation.y += dt * 0.18 })
  const M = MACHINES[index]
  return <group ref={g}><Pedestal r={2.3} /><M /></group>
}
