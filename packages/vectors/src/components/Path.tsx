import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface PathProps {
  d: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  /** Enable draw-on animation that reveals the stroke over time */
  drawOn?: boolean;
  drawDelay?: number;
  drawDuration?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const Path: React.FC<PathProps> = ({
  d,
  fill = 'none',
  stroke = 'currentColor',
  strokeWidth = 2,
  opacity = 1,
  drawOn = false,
  drawDelay = 0,
  drawDuration = 30,
  style,
  className,
}) => {
  const frame = useCurrentFrame();
  const pathRef = React.useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = React.useState(0);

  React.useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, [d]);

  let strokeDashoffset: number | undefined;
  let strokeDasharray: string | undefined;

  if (drawOn && pathLength > 0) {
    const progress = interpolate(frame, [drawDelay, drawDelay + drawDuration], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    strokeDasharray = `${pathLength}`;
    strokeDashoffset = pathLength * (1 - progress);
  }

  return (
    <svg style={{ overflow: 'visible', ...style }} className={className}>
      <path
        ref={pathRef}
        d={d}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        opacity={opacity}
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
