import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { S, env } from '../animations/state'
import { Box, Cyl, Gear, mats } from './parts'

/*
  Contact call-to-action background: a bank of meshing gears, a piston rod pair and a rotating indexing disc,
  at different depths so the parallax is real. It fills the CTA band (anchor "ctabg"); S.cin (scroll) tilts it in.
  The travelling engine docks on the right of the same band (slot "contact").
*/
export default function CtaMachinery() {
  const g = useRef(), rod1 = useRef(), rod2 = useRef(), disc = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, e = S.cin * S.cin * (3 - 2 * S.cin)
    g.current.rotation.x = (1 - e) * 0.5 + (env.reduced ? 0 : Math.sin(t * 0.3) * 0.04)
    g.current.rotation.y = -0.18 + S.mx * 0.1
    g.current.position.z = -1.2 + e * 0.6
    if (env.reduced) return
    rod1.current.position.y = Math.sin(t * 1.8) * 0.28
    rod2.current.position.y = Math.sin(t * 1.8 + Math.PI) * 0.28
    disc.current.rotation.z = -t * 0.25
  })
  return (
    <group ref={g}>
      {/* big gear train, far left and back */}
      <Gear teeth={40} r={1.9} w={0.22} speed={0.12} m="dark" position={[-6.2, -0.3, -1.6]} />
      <Gear teeth={22} r={1.05} w={0.22} speed={-0.22} m="steel" position={[-3.75, 0.3, -1.5]} />
      <Gear teeth={14} r={0.66} w={0.22} speed={0.35} m="yellow" holes={false} position={[-2.35, -1.2, -1.4]} />
      {/* second train, top and bottom edge so the text area stays calm */}
      <Gear teeth={30} r={1.4} w={0.2} speed={-0.16} m="steel" position={[1.2, 2.5, -2.4]} />
      <Gear teeth={16} r={0.75} w={0.2} speed={0.3} m="dark" position={[3.05, 1.7, -2.3]} />
      <Gear teeth={26} r={1.2} w={0.2} speed={0.18} m="dark" position={[5.6, -2.5, -2.2]} />
      {/* indexing disc with yellow marks */}
      <group ref={disc} position={[6.4, 1.2, -1.8]}>
        <Cyl r={1.1} h={0.16} rot={[Math.PI / 2, 0, 0]} m="steel" seg={64} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2
          return <Box key={i} s={[0.07, 0.22, 0.2]} p={[Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0.1]} rot={[0, 0, a + Math.PI / 2]} m={i % 3 ? 'black' : 'line'} />
        })}
        <Cyl r={0.3} h={0.24} rot={[Math.PI / 2, 0, 0]} m="accent" />
      </group>
      {/* two counter-moving piston rods */}
      {[[-0.4, rod1], [0.4, rod2]].map(([x, ref], i) => (
        <group key={i} position={[x - 0.4, -1.9, -1.2]}>
          <Cyl r={0.2} h={1.1} p={[0, -0.2, 0]} m="dark" />
          <group ref={ref}><Cyl r={0.06} h={1.3} p={[0, 0.9, 0]} m="steel" /><Cyl r={0.17} h={0.14} p={[0, 0.25, 0]} m="yellow" /></group>
        </group>
      ))}
      {/* yellow light strips */}
      <Box s={[0.05, 5.2, 0.05]} p={[-1.4, 0, -2.6]} m="line" />
      <Box s={[12, 0.04, 0.04]} p={[0, -2.9, -1.0]} m="line" />
    </group>
  )
}
