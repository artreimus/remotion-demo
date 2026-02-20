import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const scaleIn = spring({
    frame,
    fps,
    config: { damping: 14 }
  });

  return (
    <AbsoluteFill className="absolute-center" style={{ opacity: fadeIn }}>
       <h1 
          className="gradient-text-gold" 
          style={{ 
            fontSize: '120px', 
            transform: `scale(${scaleIn})`,
            marginBottom: '40px'
          }}
        >
          Bitcoin
        </h1>
        <h2 style={{ fontSize: '50px', letterSpacing: '5px' }}>
          The Future of Finance
        </h2>
    </AbsoluteFill>
  );
};
