import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Sphere from '../components/Sphere.tsx'

export default function SceneView() {
  return (
    <div className="scene">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <color attach="background" args={['#0b0d12']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <Sphere />
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  )
}
