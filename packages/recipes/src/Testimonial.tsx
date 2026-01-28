import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Img } from 'remotion';
import { useTokens } from '@framefx/core';

export interface TestimonialProps {
  /** Quote text */
  quote: string;
  /** Author name */
  author: string;
  /** Avatar image URL */
  avatar?: string;
  /** Company or title */
  company?: string;
  /** Star rating (1-5) */
  rating?: number;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

const Star: React.FC<{ filled: boolean; opacity: number }> = ({
  filled,
  opacity,
}) => (
  <span
    style={{
      fontSize: 20,
      color: filled ? '#facc15' : 'rgba(255,255,255,0.2)',
      opacity,
    }}
  >
    {'\u2605'}
  </span>
);

export const Testimonial: React.FC<TestimonialProps> = ({
  quote,
  author,
  avatar,
  company,
  rating,
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const quoteOpacity = interpolate(
    frame,
    [0, tokens.duration.enter],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const quoteSlideY = interpolate(
    frame,
    [0, tokens.duration.enter],
    [15, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const authorOpacity = interpolate(
    frame,
    [12, 12 + tokens.duration.enter],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const ratingOpacity = interpolate(
    frame,
    [20, 20 + tokens.duration.enter],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const clampedRating = rating
    ? Math.min(5, Math.max(1, Math.round(rating)))
    : 0;

  return (
    <AbsoluteFill
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...customStyle,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: 700,
          padding: '0 60px',
          gap: 24,
          textAlign: 'center',
        }}
      >
        {/* Quote marks and text */}
        <div
          style={{
            opacity: quoteOpacity,
            transform: `translateY(${quoteSlideY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontFamily: 'Georgia, serif',
              color: 'rgba(255,255,255,0.12)',
              lineHeight: 0.8,
              marginBottom: -10,
              userSelect: 'none',
            }}
          >
            {'\u201C'}
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 400,
              color: '#ffffff',
              fontFamily: 'sans-serif',
              lineHeight: 1.6,
              fontStyle: 'italic',
            }}
          >
            {quote}
          </div>
        </div>

        {/* Rating */}
        {clampedRating > 0 && (
          <div
            style={{
              display: 'flex',
              gap: 4,
              opacity: ratingOpacity,
            }}
          >
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} filled={i < clampedRating} opacity={1} />
            ))}
          </div>
        )}

        {/* Author */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            opacity: authorOpacity,
          }}
        >
          {avatar && (
            <Img
              src={avatar}
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                objectFit: 'cover',
              }}
            />
          )}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: avatar ? 'flex-start' : 'center',
            }}
          >
            <div
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: '#ffffff',
                fontFamily: 'sans-serif',
              }}
            >
              {author}
            </div>
            {company && (
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: 'rgba(255,255,255,0.5)',
                  fontFamily: 'sans-serif',
                }}
              >
                {company}
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
