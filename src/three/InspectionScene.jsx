import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { S, env } from '../animations/state'
import { Cyl, Box } from './parts'

const X90 = [Math.PI / 2, 0, 0]

export default function InspectionScene() {
  const g = useRef(), needle = useRef()
  useFrame(({ clock }) => {
    g.current.rotation.y = -0.4 + (env.reduced ? 0 : Math.sin(clock.elapsedTime * 0.3) * 0.15) + S.mx * 0.3
    needle.current.rotation.z = -S.needle * Math.PI * 1.6 + 0.4
  })
  return (
    <group ref={g} position={[0, -0.5, 0]}>
      <Box s={[3.2, 0.25, 1.9]} p={[0, -0.12, 0]} m="granite" />
      {[0, 1, 2].map((i) => <Box key={i} s={[0.6 - i * 0.08, 0.1, 0.28]} p={[-0.2 + i * 0.03, 0.05 + i * 0.1, 0.3]} />)}
      <mesh position={[-1.0, 0.14, 0.25]} rotation={X90} castShadow><torusGeometry args={[0.34, 0.1, 24, 48]} /><meshStandardMaterial color="#ffffff" metalness={1} roughness={0.2} /></mesh>
      <Cyl r={0.06} h={1.5} p={[0.9, 0.75, -0.55]} m="dark" />
      <Box s={[0.9, 0.07, 0.07]} p={[0.5, 1.45, -0.55]} m="dark" />
      <group position={[0.25, 1.1, -0.45]}>
        <Cyl r={0.34} h={0.14} rot={X90} m="accent" />
        <Cyl r={0.29} h={0.15} rot={X90} p={[0, 0, 0.005]} m="white" />
        {Array.from({ length: 24 }).map((_, i) => (
          <Box key={i} s={[0.012, 0.05, 0.01]} p={[Math.sin(i * 0.26 - 2.0) * 0.25, Math.cos(i * 0.26 - 2.0) * 0.25, 0.085]} rot={[0, 0, -(i * 0.26 - 2.0)]} m="black" />
        ))}
        <group ref={needle} position={[0, 0, 0.1]}><Box s={[0.018, 0.25, 0.012]} p={[0, 0.11, 0]} m="yellow" /></group>
        <Cyl r={0.03} h={0.5} p={[0, -0.4, 0]} />
      </group>
      <Box s={[0.5, 0.08, 0.5]} p={[0.25, 0.04, -0.45]} m="steel" />
    </group>
  )
}
