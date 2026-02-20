import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneLayout } from '../components/SceneLayout';
import { CinematicText } from '../components/CinematicText';

export const WhatIsEth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1Spring = spring({ frame: frame - 45, fps, config: { damping: 15 } });
  const card2Spring = spring({ frame: frame - 60, fps, config: { damping: 15 } });

  const card1Y = interpolate(card1Spring, [0, 1], [40, 0]);
  const card2Y = interpolate(card2Spring, [0, 1], [40, 0]);
  
  const card1Opacity = interpolate(card1Spring, [0, 1], [0, 1]);
  const card2Opacity = interpolate(card2Spring, [0, 1], [0, 1]);

  // Floating animation
  const float = (offset: number) => Math.sin((frame + offset) / 20) * 10;

  return (
    <SceneLayout>
      <div style={{ transform: `scale(${interpolate(frame, [0, 210], [1, 1.05])})` }}>
        <div style={{ height: 160, display: 'flex', justifyContent: 'center' }}>
          {frame > 15 && (
            <CinematicText 
              text="WHAT IS ETHEREUM?" 
              style={{ fontSize: 90, fontWeight: 900, color: 'white' }} 
            />
          )}
        </div>

        <div style={{ marginTop: 80, display: 'flex', gap: 60, justifyContent: 'center' }}>
          <div 
            className="glass-card" 
            style={{ 
              width: 350, 
              opacity: card1Opacity, 
              transform: `translateY(${card1Y + float(0)}px) rotateZ(-1deg)`,
              borderColor: 'rgba(98, 126, 234, 0.3)',
            }}
          >
            <h2 style={{ color: '#627EEA', fontSize: 40, fontWeight: 900, marginBottom: 20 }}>Smart Contracts</h2>
            <p style={{ fontSize: 24, lineHeight: 1.5, color: 'rgba(255, 255, 255, 0.7)' }}>Self-executing code that runs exactly as programmed.</p>
          </div>

          <div 
            className="glass-card" 
            style={{ 
              width: 350, 
              opacity: card2Opacity, 
              transform: `translateY(${card2Y + float(50)}px) rotateZ(1deg)`,
              borderColor: 'rgba(194, 46, 208, 0.3)',
            }}
          >
            <h2 style={{ color: '#C22ED0', fontSize: 40, fontWeight: 900, marginBottom: 20 }}>DApps</h2>
            <p style={{ fontSize: 24, lineHeight: 1.5, color: 'rgba(255, 255, 255, 0.7)' }}>Decentralized applications without middle-men.</p>
          </div>
        </div>
      </div>
    </SceneLayout>
  );
};
