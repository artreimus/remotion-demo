import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, AbsoluteFill } from 'remotion';
import { SceneLayout } from '../components/SceneLayout';
import { EthLogo } from '../components/EthLogo';
import { CinematicText } from '../components/CinematicText';

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cinematic Camera Zoom
  const cameraScale = interpolate(frame, [0, 150], [1.1, 1], {
    extrapolateRight: 'clamp',
  });

  // Logo Reveal
  const logoReveal = spring({
    frame,
    fps,
    config: {
      damping: 10,
    },
  });

  const logoOpacity = interpolate(frame, [0, 30], [0, 1]);
  const logoScale = interpolate(logoReveal, [0, 1], [0.8, 1]);
  const logoRotate = interpolate(frame, [0, 150], [0, 10]); // Slow cinematic rotation
  const logoBlur = interpolate(frame, [0, 30], [20, 0]);

  // Pulse effect (heartbeat of Ethereum)
  const pulse = Math.sin(frame / 10) * 0.05 + 1;

  return (
    <SceneLayout>
      <AbsoluteFill style={{ transform: `scale(${cameraScale})` }}>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
          <div
            style={{
              opacity: logoOpacity,
              transform: `scale(${logoScale * pulse}) rotateY(${logoRotate}deg)`,
              filter: `blur(${logoBlur}px) drop-shadow(0 0 50px rgba(98, 126, 234, 0.5))`,
              perspective: '1000px',
            }}
          >
            <EthLogo size={350} />
          </div>
          
          <div style={{ marginTop: 60, height: 160, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {frame > 30 && (
              <CinematicText 
                text="ETHEREUM" 
                style={{ fontSize: 110, fontWeight: 900, letterSpacing: '-2px', color: 'white', filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))' }} 
              />
            )}
            {frame > 60 && (
              <div 
                style={{ 
                  opacity: interpolate(frame, [60, 90], [0, 0.6]),
                  marginTop: 10,
                }}
              >
                <p className="subtitle">THE WORLD COMPUTER</p>
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    </SceneLayout>
  );
};
