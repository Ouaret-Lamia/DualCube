"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import Cube from "@/components/cube"
import { useIsMobile } from "@/hooks/use-mobile"

export default function Home() {
  const isMobile = useIsMobile()

  return (
    <main className={`flex w-full h-screen ${isMobile ? 'flex-col' : 'flex-row'} gap-0`}>
       <div className={`${isMobile ? 'w-[100vw]' : 'w-1/2'} h-full bg-gradient-to-b from-zinc-900 to-zinc-950`}>
        <Canvas camera={{ position: [0, 0, 3] }}>
          <ambientLight intensity={2} />
          <Cube color="#ffffff" edgeColor="#000000"/>
          <OrbitControls />
        </Canvas>
      </div>

      <div className={`${isMobile ? 'w-[100vw]' : 'w-1/2'} h-full bg-gradient-to-b from-zinc-400 to-zinc-450`}>
        <Canvas camera={{ position: [0, 0, 3] }}>
          <ambientLight intensity={2.5} />
          <Cube color="#000000" edgeColor="#ffffff"/>
          <OrbitControls />
        </Canvas>
      </div>
    </main>
  )
}
