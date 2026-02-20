import React from 'react';
import { interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { SceneLayout } from '../components/SceneLayout';
import { CinematicText } from '../components/CinematicText';

export const ProofOfStake: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const energyProgress = interpolate(frame, [fps * 2.5, fps * 4.5], [1, 0.0005], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  // Remotion interpolate requires strictly increasing inputRange
  const glowIntensity = interpolate(energyProgress, [0.0005, 1], [0, 40]);
  const energyScale = interpolate(energyProgress, [0.0005, 1], [1, 1.1]);

  return (
    <SceneLayout>
      <div style={{ transform: `scale(${interpolate(frame, [0, 210], [1.1, 1])})` }}>
        <div style={{ height: 160, display: 'flex', justifyContent: 'center' }}>
          {frame > 15 && (
            <CinematicText 
              text="PROOF OF STAKE" 
              style={{ fontSize: 90, fontWeight: 900, color: 'white' }} 
            />
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 80 }}>
          <p 
            style={{ 
              fontSize: 32, 
              color: 'rgba(255, 255, 255, 0.8)', 
              marginBottom: 60,
              maxWidth: 800,
              textAlign: 'center',
              lineHeight: 1.4,
              opacity: interpolate(frame, [30, 60], [0, 1]),
            }}
          >
            The Merge reduced Ethereum's energy consumption by 99.95%
          </p>

          <div style={{ position: 'relative', width: 800, height: 40, background: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, padding: 8, border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <div 
              style={{ 
                height: '100%', 
                width: `${energyProgress * 100}%`, 
                background: 'linear-gradient(90deg, #4CAF50, #8BC34A)',
                borderRadius: 20,
                boxShadow: `0 0 ${glowIntensity}px rgba(76, 175, 80, 0.6)`,
                transform: `scale(${energyScale})`,
              }} 
            />
          </div>

          <div style={{ 
            marginTop: 40, 
            fontSize: 64, 
            fontWeight: 900, 
            color: interpolateColors(energyProgress, [0.0005, 1], ['#4CAF50', '#FF3D00']),
            filter: `drop-shadow(0 0 20px rgba(76, 175, 80, 0.3))`,
          }}>
            {(energyProgress * 100).toFixed(2)}%
          </div>
        </div>
      </div>
    </SceneLayout>
  );
};
