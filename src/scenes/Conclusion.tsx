import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';
import { SceneLayout } from '../components/SceneLayout';
import { EthLogo } from '../components/EthLogo';
import { CinematicText } from '../components/CinematicText';

export const Conclusion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoReveal = spring({
    frame,
    fps,
    config: { stiffness: 60 },
  });

  const logoScale = interpolate(logoReveal, [0, 1], [0.5, 1]);
  const logoOpacity = interpolate(frame, [0, 30], [0, 1]);
  
  // Final dramatic zoom out
  const cameraScale = interpolate(frame, [0, 120], [1, 0.9], {
    extrapolateRight: 'clamp',
  });

  return (
    <SceneLayout>
      <AbsoluteFill style={{ transform: `scale(${cameraScale})` }}>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
          <div
            style={{
              opacity: logoOpacity,
              transform: `scale(${logoScale})`,
              filter: `drop-shadow(0 0 50px rgba(98, 126, 234, 0.4))`,
            }}
          >
            <EthLogo size={250} />
          </div>
          
          <div style={{ marginTop: 60, height: 160, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {frame > 30 && (
              <CinematicText 
                text="BUILD THE FUTURE" 
                style={{ fontSize: 90, fontWeight: 900, color: 'white' }} 
              />
            )}
            
            {frame > 60 && (
              <div style={{ opacity: interpolate(frame, [60, 90], [0, 1]), marginTop: 20 }}>
                <p 
                  className="subtitle" 
                  style={{ 
                    fontSize: 28, 
                    color: 'rgba(255, 255, 255, 0.6)', 
                    letterSpacing: '8px',
                    textAlign: 'center'
                  }}
                >
                  OPEN. PERMISSIONLESS. PROGRAMMABLE.
                </p>
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    </SceneLayout>
  );
};
