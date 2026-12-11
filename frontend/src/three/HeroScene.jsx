import { Canvas } from '@react-three/fiber';
import DeveloperWorkspace from './DeveloperWorkspace';
export default function HeroScene({ fallback }) {
  return <Canvas

    camera={{ position: [4, 3.2, 7.7], fov: 43 }}

    dpr={[1, 1.25]}

    gl={{ antialias: true, alpha: true }}

    fallback={fallback}

  >
    <ambientLight intensity={1.1} />
    <directionalLight position={[3, 5, 5]} intensity={3} color="#e8dfff" />
    <pointLight position={[-3, 0, 2]} intensity={18} color="#9e7cf4" />
    <DeveloperWorkspace />
  </Canvas>;
}
