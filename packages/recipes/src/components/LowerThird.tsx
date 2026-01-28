import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface LowerThirdProps {
  name: string;
  title?: string;
  accentColor?: string;
  textColor?: string;
  backgroundColor?: string;
  position?: 'left' | 'center' | 'right';
  delay?: number;
  style?: React.CSSProperties;
}

export const LowerThird: React.FC<LowerThirdProps> = ({
  name,
  title,
  accentColor = '#3B82F6',
  textColor = '#ffffff',
  backgroundColor = 'rgba(0, 0, 0, 0.7)',
  position = 'left',
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();

  const barWidth = interpolate(frame, [delay, delay + 12], [0, 100], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const textOpacity = interpolate(frame, [delay + 6, delay + 18], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const textX = interpolate(frame, [delay + 6, delay + 18], [20, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });

  const posStyle: React.CSSProperties =
    position === 'center' ? { left: '50%', transform: 'translateX(-50%)' }
    : position === 'right' ? { right: 48 }
    : { left: 48 };

  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', bottom: 80, ...posStyle, ...style }}>
        <div style={{
          width: `${barWidth}%`,
          height: 3,
          backgroundColor: accentColor,
          marginBottom: 8,
        }} />
        <div style={{
          backgroundColor,
          padding: '12px 24px',
          opacity: textOpacity,
          transform: `translateX(${textX}px)`,
        }}>
          <div style={{ color: textColor, fontSize: 28, fontWeight: 700 }}>{name}</div>
          {title && (
            <div style={{ color: textColor, fontSize: 18, fontWeight: 400, opacity: 0.8, marginTop: 4 }}>
              {title}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
