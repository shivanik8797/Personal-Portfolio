import { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

// A small procedural editor texture: no external fonts, images or model files needed.
export default function WorkspaceScreen() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 448;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#12101c';
    ctx.fillRect(0, 0, 768, 448);
    ctx.fillStyle = '#292237';
    ctx.fillRect(0, 0, 768, 48);
    ['#e2a4b6', '#d8bd84', '#86ddb5'].forEach((color, i) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(22 + i * 23, 24, 6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.font = '19px monospace';
    ctx.fillStyle = '#d8c6ff';
    ctx.fillText('workspace.ts', 560, 31);
    ctx.fillStyle = '#1e192a';
    ctx.fillRect(0, 48, 132, 400);
    ctx.fillStyle = '#aaa0c0';
    ctx.font = '17px monospace';
    ['EXPLORER', 'src/', '  App', '  projects', '  styles', 'README'].forEach((line, i) => ctx.fillText(line, 12, 84 + i * 40));
    const lines = [
      ['// Build with purpose.', '#9a91ad'],
      ['const developer = {', '#c5afff'],
      ['  name: "Shivani",', '#98e4bd'],
      ['  focus: "AI + Web",', '#98e4bd'],
      ['  mindset: "Learn",', '#98e4bd'],
      ['};', '#c5afff'],
      ['', '#ffffff'],
      ['export { developer };', '#e6b5ff'],
    ];
    ctx.font = '23px monospace';
    lines.forEach(([line, color], i) => {
      ctx.fillStyle = '#7a718d';
      ctx.fillText(String(i + 1), 148, 100 + i * 38);
      ctx.fillStyle = color;
      ctx.fillText(line, 191, 100 + i * 38);
    });
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    return result;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh position={[0, 1.04, .105]}>
      <planeGeometry args={[3.18, 1.91]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}
