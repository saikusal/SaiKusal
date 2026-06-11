import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function Core() {
  const group = useRef<THREE.Group>(null!)
  const inner = useRef<THREE.Mesh>(null!)
  const ring1 = useRef<THREE.Line>(null!)
  const ring2 = useRef<THREE.Line>(null!)
  const nodesRef = useRef<THREE.Group>(null!)
  const { mouse } = useThree()

  const nodes = useMemo(() => {
    const arr: { r: number; th: number; ph: number; sp: number; color: number }[] = []
    for (let i = 0; i < 70; i++) {
      arr.push({
        r: 2.1 + Math.random() * 1.5,
        th: Math.random() * Math.PI * 2,
        ph: Math.acos(2 * Math.random() - 1),
        sp: 0.002 + Math.random() * 0.004,
        color: i % 3 === 0 ? 0x5dcaa5 : 0x5dcaff,
      })
    }
    return arr
  }, [])

  const ringPoints = (rad: number) => {
    const pts: THREE.Vector3[] = []
    for (let a = 0; a <= 80; a++) {
      const t = (a / 80) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(t) * rad, Math.sin(t) * rad, 0))
    }
    return new THREE.BufferGeometry().setFromPoints(pts)
  }

  const r1Geo = useMemo(() => ringPoints(2.5), [])
  const r2Geo = useMemo(() => ringPoints(2.95), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y += 0.0035
      group.current.rotation.x = Math.sin(t * 0.4) * 0.12
    }
    if (inner.current) inner.current.scale.setScalar(1 + Math.sin(t * 2) * 0.07)
    if (ring1.current) ring1.current.rotation.z += 0.003
    if (ring2.current) ring2.current.rotation.z -= 0.0022
    if (nodesRef.current) {
      nodesRef.current.children.forEach((child, i) => {
        const n = nodes[i]
        n.th += n.sp
        child.position.set(
          n.r * Math.sin(n.ph) * Math.cos(n.th),
          n.r * Math.cos(n.ph),
          n.r * Math.sin(n.ph) * Math.sin(n.th)
        )
      })
    }
    // mouse parallax on camera
    state.camera.position.x += (mouse.x * 1.3 - state.camera.position.x) * 0.04
    state.camera.position.y += (mouse.y * 0.9 - state.camera.position.y) * 0.04
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={group}>
      <lineSegments>
        <wireframeGeometry args={[new THREE.IcosahedronGeometry(1.55, 1)]} />
        <lineBasicMaterial color={0x5dcaff} transparent opacity={0.55} />
      </lineSegments>

      <mesh ref={inner}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshBasicMaterial color={0x7f77dd} transparent opacity={0.16} />
      </mesh>

      <group ref={nodesRef}>
        {nodes.map((n, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color={n.color} />
          </mesh>
        ))}
      </group>

      {/* @ts-expect-error line is valid R3F intrinsic */}
      <line ref={ring1} geometry={r1Geo} rotation={[Math.PI / 2.4, 0, 0]}>
        <lineBasicMaterial color={0x5dcaa5} transparent opacity={0.32} />
      </line>
      {/* @ts-expect-error line is valid R3F intrinsic */}
      <line ref={ring2} geometry={r2Geo} rotation={[Math.PI / 3.2, 0.4, 0]}>
        <lineBasicMaterial color={0x7f77dd} transparent opacity={0.3} />
      </line>
    </group>
  )
}

function Starfield() {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const p = new Float32Array(400 * 3)
    for (let i = 0; i < 400; i++) {
      p[i * 3] = (Math.random() - 0.5) * 50
      p[i * 3 + 1] = (Math.random() - 0.5) * 38
      p[i * 3 + 2] = (Math.random() - 0.5) * 24 - 10
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3))
    return g
  }, [])
  return (
    <points geometry={geo}>
      <pointsMaterial color={0x2a4a7a} size={0.045} transparent opacity={0.8} />
    </points>
  )
}

export default function AICore() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 55 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Starfield />
      <Core />
    </Canvas>
  )
}
