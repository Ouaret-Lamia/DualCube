"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Mesh } from "three"
import { Edges } from "@react-three/drei"

interface CubeProps {
  color?: string
  edgeColor?: string
}

export default function Cube({ color = "#0066ff", edgeColor = "#ffffff" }: CubeProps) {
  const meshRef = useRef<Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />

      <Edges
        linewidth={1}
        color={edgeColor} 
      />
    </mesh>
  )
}
