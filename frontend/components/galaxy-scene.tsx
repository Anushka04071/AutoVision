'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function GalaxyParticles() {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => {
    const count = 9000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const arms = 4
    const radiusMax = 9
    const spin = 1.1
    const randomness = 0.55

    // teal + amber palette
    const inner = new THREE.Color('#6fe3ff')
    const outer = new THREE.Color('#ffb24d')

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = Math.pow(Math.random(), 1.5) * radiusMax
      const branch = ((i % arms) / arms) * Math.PI * 2
      const spinAngle = radius * spin

      const rx = (Math.random() - 0.5) * randomness * radius * 0.4
      const ry = (Math.random() - 0.5) * randomness * radius * 0.18
      const rz = (Math.random() - 0.5) * randomness * radius * 0.4

      positions[i3] = Math.cos(branch + spinAngle) * radius + rx
      positions[i3 + 1] = ry
      positions[i3 + 2] = Math.sin(branch + spinAngle) * radius + rz

      const mixed = inner.clone().lerp(outer, radius / radiusMax)
      colors[i3] = mixed.r
      colors[i3 + 1] = mixed.g
      colors[i3 + 2] = mixed.b
    }
    return { positions, colors }
  }, [])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.06
    }
  })

  return (
    <points ref={pointsRef} rotation={[0.5, 0, 0.1]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        vertexColors
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function MetallicCore() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.25
      meshRef.current.rotation.y += delta * 0.35
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.15, 0.34, 220, 32]} />
        <meshStandardMaterial
          color="#9fb4c9"
          metalness={1}
          roughness={0.18}
          emissive="#0bd3ff"
          emissiveIntensity={0.18}
        />
      </mesh>
    </Float>
  )
}

function StarField() {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const count = 1400
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40
      arr[i * 3 + 1] = (Math.random() - 0.5) * 40
      arr[i * 3 + 2] = (Math.random() - 0.5) * 40
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.01
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#aab6d6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

export function GalaxyScene() {
  return (
    <Canvas
      camera={{ position: [0, 4.5, 9], fov: 55 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 6, 6]} intensity={120} color="#6fe3ff" />
      <pointLight position={[-6, -3, -4]} intensity={80} color="#ffb24d" />
      <StarField />
      <GalaxyParticles />
      <MetallicCore />
    </Canvas>
  )
}
