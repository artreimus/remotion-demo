import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const FadeIn: React.FC<{ children: React.ReactNode; delayInSeconds?: number }> = ({ 
  children, 
  delayInSeconds = 0 
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const startFrame = delayInSeconds * fps;
  const endFrame = (delayInSeconds + 1) * fps;

  const opacity = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(frame, [startFrame, endFrame], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)` }}>
      {children}
    </div>
  );
};
