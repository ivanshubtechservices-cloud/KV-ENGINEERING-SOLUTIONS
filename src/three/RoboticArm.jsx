import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { S, env } from '../animations/state'
import { Cyl, Box } from './parts'

const L1 = 1.5, L2 = 1.5, B = { x: -2.7, y: -1.5 }
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// Two-link robotic arm solved with analytic IK; its gripper reaches towards the engine in the About section.
export default function RoboticArm() {
  const g = useRef(), up = useRef(), fo = useRef(), f1 = useRef(), f2 = useRef()
  useFrame(() => {
    g.current.visible = S.arm > 0.01 && !env.mobile
    if (!g.current.visible) return
    const e = S.arm * S.arm * (3 - 2 * S.arm)
    const tx = -2.2 + 0.8 * e, ty = -0.7 + 1.6 * e
    const dx = tx - B.x, dy = ty - B.y
    const d = Math.min(Math.hypot(dx, dy), L1 + L2 - 0.01)
    const a = Math.atan2(dy, dx)
    const b = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1))
    const th1 = a + b
    const th2 = Math.atan2(dy - Math.sin(th1) * L1, dx - Math.cos(th1) * L1)
    up.current.rotation.z = th1
    fo.current.rotation.z = th2 - th1
    const gap = 0.05 + (1 - e) * 0.14
    f1.current.position.y = gap; f2.current.position.y = -gap
  })
  return (
    <group ref={g} position={[B.x, B.y, 0.2]}>
      <Cyl r={0.38} h={0.3} p={[0, -0.15, 0]} m="dark" />
      <Cyl r={0.24} h={0.5} p={[0, 0.1, 0]} m="accent" />
      <group ref={up}>
        <Cyl r={0.2} h={0.36} rot={[Math.PI / 2, 0, 0]} />
        <Box s={[L1, 0.2, 0.3]} p={[L1 / 2, 0, 0]} m="steel" />
        <Cyl r={0.055} h={L1 * 0.7} rot={[0, 0, Math.PI / 2]} p={[L1 / 2, 0.2, 0.1]} m="yellow" />
        <group position={[L1, 0, 0]}>
          <Cyl r={0.16} h={0.4} rot={[Math.PI / 2, 0, 0]} m="dark" />
          <group ref={fo}>
            <Box s={[L2, 0.17, 0.24]} p={[L2 / 2, 0, 0]} m="steel" />
            <group position={[L2, 0, 0]}>
              <Cyl r={0.11} h={0.3} rot={[Math.PI / 2, 0, 0]} m="accent" />
              <Box s={[0.12, 0.34, 0.2]} p={[0.1, 0, 0]} m="dark" />
              <group ref={f1}><Box s={[0.3, 0.05, 0.16]} p={[0.28, 0, 0]} m="steel" /></group>
              <group ref={f2}><Box s={[0.3, 0.05, 0.16]} p={[0.28, 0, 0]} m="steel" /></group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}
