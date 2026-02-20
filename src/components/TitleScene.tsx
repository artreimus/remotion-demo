import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for logo
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12 },
    durationInFrames: 30,
  });

  // Opacity fade in
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Subtitle fade in delayed
  const subtitleOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill className="absolute-center" style={{ opacity }}>
      {/* SVG Bitcoin Logo */}
      <div
        className="glow-box"
        style={{
          transform: `scale(${logoScale})`,
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          backgroundColor: '#F7931A',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '30px',
        }}
      >
        <svg
          width="100"
          height="100"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.5 12h11m-11 0a2.5 2.5 0 0 0 2.5 2.5H12a2.5 2.5 0 0 0 2.5-2.5m-9-2.5A2.5 2.5 0 0 1 8 7h4a2.5 2.5 0 0 1 2.5 2.5H6.5m2.5-5v2M12 4v3m-3 10v3m4-3v3m1-15H8m9 6h2m-2 5h2M4 12H2M6 8H4m2 8H4"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h1
        className="gradient-text-gold"
        style={{
          fontSize: '120px',
          letterSpacing: '10px',
        }}
      >
        BITCOIN
      </h1>

      <h2
        style={{
          fontSize: '40px',
          color: '#A0AEC0',
          fontWeight: 400,
          marginTop: '20px',
          opacity: subtitleOpacity,
        }}
      >
        The Digital Revolution
      </h2>
    </AbsoluteFill>
  );
};
