import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, random } from 'remotion';

export interface NoiseProps {
  intensity?: number;
  speed?: number;
  color?: boolean;
  opacity?: number;
  blendMode?: React.CSSProperties['mixBlendMode'];
  style?: React.CSSProperties;
}

export const Noise: React.FC<NoiseProps> = ({
  intensity = 0.3,
  speed = 1,
  color = false,
  opacity = 0.15,
  blendMode = 'overlay',
  style,
}) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame * speed);

  const svgContent = useMemo(() => {
    const size = 200;
    const pixels: string[] = [];
    for (let y = 0; y < size; y += 2) {
      for (let x = 0; x < size; x += 2) {
        const r = random(`${seed}-${x}-${y}-r`);
        if (r < intensity) {
          const brightness = random(`${seed}-${x}-${y}-b`);
          const fill = color
            ? `rgb(${Math.floor(random(`${seed}-${x}-${y}-cr`) * 255)},${Math.floor(random(`${seed}-${x}-${y}-cg`) * 255)},${Math.floor(random(`${seed}-${x}-${y}-cb`) * 255)})`
            : `rgb(${Math.floor(brightness * 255)},${Math.floor(brightness * 255)},${Math.floor(brightness * 255)})`;
          pixels.push(`<rect x="${x}" y="${y}" width="2" height="2" fill="${fill}"/>`);
        }
      }
    }
    return pixels.join('');
  }, [seed, intensity, color]);

  const svg = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">${svgContent}</svg>`)}`;

  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url("${svg}")`,
        backgroundRepeat: 'repeat',
        opacity,
        mixBlendMode: blendMode,
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
};
