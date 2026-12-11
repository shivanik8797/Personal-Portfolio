import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import WorkspaceScreen from './WorkspaceScreen';
function Block({ position, size, color, metalness = 0.15 }) {
  return <mesh position={position}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} metalness={metalness} roughness={.45} />
  </mesh>;
}
export default function DeveloperWorkspace() {
  const group = useRef();
  useFrame(({ pointer }) => {
    if (group.current) {
      group.current.rotation.y += ((-.2 + pointer.x * .3) - group.current.rotation.y) * .045;
      group.current.rotation.x += ((pointer.y * .13) - group.current.rotation.x) * .045;
    }
  });
  return <Float speed={1.4} rotationIntensity={.09} floatIntensity={.35}>
    <group ref={group} rotation={[0, -.2, 0]}>
      <Block position={[0, -.6, 0]} size={[3.45, .15, 2.1]} color="#9283ad" metalness={0.65} />
      <Block position={[0, -.51, .05]} size={[3.22, .035, 1.9]} color="#2c263b" />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 }, (_, c) => <Block

        key={`${r}-${c}`}

        position={[-1.4 + c * .25, -.478, -.68 + r * .23]}

        size={[.19, .045, .17]}

        color={r === 0 ? '#8c7cbb' : '#514760'}

      />))}
      <Block position={[0, -.476, .72]} size={[.87, .035, .48]} color="#82748e" />
      <group position={[0, -.53, -1.02]} rotation={[-.16, 0, 0]}>
        <Block position={[0, 1.04, 0]} size={[3.42, 2.14, .12]} color="#9283ad" metalness={0.55} />
        <Block position={[0, 1.04, .071]} size={[3.20, 1.94, .025]} color="#151321" />
        <WorkspaceScreen />
      </group>
      <mesh position={[-2.05, .8, -.15]} rotation={[.15, .4, .3]}>
        <octahedronGeometry args={[.24]} />
        <meshStandardMaterial color="#b5a1fd" wireframe />
      </mesh>
      <mesh position={[2.0, .3, .3]} rotation={[.4, .5, .2]}>
        <torusGeometry args={[.19, .035, 12, 32]} />
        <meshStandardMaterial color="#86ddb5" />
      </mesh>
    </group>
  </Float>;
}
