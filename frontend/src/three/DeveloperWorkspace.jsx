import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
function Block({ position, size, color, metalness = 0.15 }) { return <mesh position={position}>
    <boxGeometry args={size}/>
    <meshStandardMaterial color={color} metalness={metalness} roughness={.45}/>
  </mesh>; }
export default function DeveloperWorkspace() {
    const group = useRef();
    useFrame(({ pointer }) => { if (group.current) {
        group.current.rotation.y += ((-.2 + pointer.x * .3) - group.current.rotation.y) * .045;
        group.current.rotation.x += ((pointer.y * .13) - group.current.rotation.x) * .045;
    } });
    return <Float speed={1.4} rotationIntensity={.09} floatIntensity={.35}>
    <group ref={group} rotation={[0, -.2, 0]}>
    <Block position={[0, -.6, 0]} size={[3.45, .15, 2.1]} color="#706780"/>
    <Block position={[0, -.51, .05]} size={[3.22, .035, 1.9]} color="#2c263b"/>
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 }, (_, c) => <Block key={`${r}-${c}`} position={[-1.4 + c * .25, -.478, -.68 + r * .23]} size={[.19, .045, .17]} color={r === 0 ? '#8c7cbb' : '#514760'}/>))}
    <Block position={[0, -.476, .72]} size={[.87, .035, .48]} color="#82748e"/>
    <group position={[0, -.53, -1.02]} rotation={[-.16, 0, 0]}>
      <Block position={[0, 1.04, 0]} size={[3.42, 2.14, .12]} color="#726781"/>
      <Block position={[0, 1.04, .071]} size={[3.20, 1.94, .025]} color="#151321"/>
      <Block position={[0, 1.88, .09]} size={[3.18, .18, .015]} color="#312940"/>
      {['#e2a4b6', '#d8bd84', '#86ddb5'].map((color, i) => <mesh key={color} position={[-1.46 + i * .12, 1.88, .11]}>
          <circleGeometry args={[.038, 16]}/>
          <meshBasicMaterial color={color}/>
        </mesh>)}
      {[[1.57, -.98, 1.08, '#b5a1fd'], [1.37, -.72, 1.43, '#86ddb5'], [1.17, -.85, 1.18, '#d8b4fe'], [.97, -.47, 1.92, '#b5a1fd'], [.77, -.83, .92, '#86ddb5'], [.57, -.56, 1.53, '#d8b4fe']].map(([y, x, width, color], i) => <Block key={i} position={[x + width / 2, y, .10]} size={[width, .065, .025]} color={color}/>)}
    </group>
    <mesh position={[-2.05, .8, -.15]} rotation={[.15, .4, .3]}>
        <octahedronGeometry args={[.24]}/>
        <meshStandardMaterial color="#b5a1fd" wireframe/>
      </mesh>
    <mesh position={[2.0, .3, .3]} rotation={[.4, .5, .2]}>
        <torusGeometry args={[.19, .035, 12, 32]}/>
        <meshStandardMaterial color="#86ddb5"/>
      </mesh>
  </group>
  </Float>;
}
