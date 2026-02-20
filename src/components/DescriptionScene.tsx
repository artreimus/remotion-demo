import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const DescriptionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slide up effect
  const slideY = interpolate(frame, [0, 30], [100, 0], {
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const highlightScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 10 },
  });

  return (
    <AbsoluteFill className="absolute-center" style={{ opacity }}>
      <div style={{ transform: `translateY(${slideY}px)`, textAlign: 'center' }}>
        <h2 style={{ fontSize: '80px', marginBottom: '40px', color: '#F8F9FA' }}>
          A Decentralized
        </h2>
        
        <h1 
          className="gradient-text-blue" 
          style={{ 
            fontSize: '100px', 
            transform: `scale(${highlightScale})`,
            display: 'inline-block' 
          }}
        >
          Digital Currency
        </h1>

        <p style={{ 
          fontSize: '36px', 
          color: '#A0AEC0', 
          marginTop: '40px', 
          maxWidth: '800px', 
          lineHeight: '1.5' 
        }}>
          No banks. No middlemen. Just pure, peer-to-peer electronic cash.
        </p>
      </div>
    </AbsoluteFill>
  );
};
