// components/ThreeHero.tsx
'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function WobbleTorus() {
  const geo = new THREE.TorusKnotGeometry(1, 0.35, 160, 32)
  const mat = new THREE.MeshStandardMaterial({ color: '#7c3aed', metalness: 0.6, roughness: 0.25 })
  let t = 0
  useFrame((state) => {
    t += state.clock.getDelta()
    const m = state.scene.children[0] as THREE.Mesh
    if (m) m.rotation.set(0.3 + Math.sin(t * 0.4) * 0.1, t * 0.5, 0)
  })
  return <mesh geometry={geo} material={mat} />
}

export function ThreeHero() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 2, 2]} intensity={1.2} />
        <WobbleTorus />
      </Canvas>
    </div>
  )
}