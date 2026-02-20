import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface CinematicTextProps {
  text: string;
  style?: React.CSSProperties;
}

export const CinematicText: React.FC<CinematicTextProps> = ({ text, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const characters = text.split('');

  return (
    <div style={{ ...style, display: 'flex', overflow: 'hidden' }}>
      {characters.map((char, i) => {
        const charFrame = frame - i * 2; // Staggered reveal
        
        const opacity = interpolate(charFrame, [0, 10], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        const translateY = spring({
          frame: charFrame,
          fps,
          config: {
            damping: 12,
            stiffness: 100,
          },
        });

        const y = interpolate(translateY, [0, 1], [40, 0]);
        const scale = interpolate(translateY, [0, 1], [1.2, 1]);
        const blur = interpolate(translateY, [0, 1], [10, 0]);

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${y}px) scale(${scale})`,
              filter: `blur(${blur}px)`,
              whiteSpace: char === ' ' ? 'pre' : 'normal',
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};
