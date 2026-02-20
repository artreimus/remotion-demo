import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const NetworkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { height, width } = useVideoConfig();

  // Draw some nodes and lines that animate opacity
  const nodes = [
    { x: width * 0.2, y: height * 0.3 },
    { x: width * 0.5, y: height * 0.2 },
    { x: width * 0.8, y: height * 0.4 },
    { x: width * 0.3, y: height * 0.7 },
    { x: width * 0.7, y: height * 0.8 },
    { x: width * 0.5, y: height * 0.6 },
  ];

  const lines = [
    [0, 1], [1, 2], [0, 3], [3, 5], [1, 5], [2, 4], [5, 4], [4, 1]
  ];

  const overallOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: overallOpacity }}>
      <svg width={width} height={height} style={{ position: 'absolute', top: 0, left: 0 }}>
        {lines.map(([n1, n2], idx) => {
          const lineAnim = interpolate(frame - (idx * 5), [0, 20], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
          const dashArray = 1000;
          const dashOffset = dashArray * (1 - lineAnim);
          
          return (
            <line
              key={`line-${idx}`}
              x1={nodes[n1].x}
              y1={nodes[n1].y}
              x2={nodes[n2].x}
              y2={nodes[n2].y}
              stroke="rgba(79, 172, 254, 0.5)"
              strokeWidth={4}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
            />
          );
        })}
        {nodes.map((node, idx) => {
          const nodeScale = interpolate(frame - (idx * 5) - 10, [0, 15], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
          return (
            <circle
              key={`node-${idx}`}
              cx={node.x}
              cy={node.y}
              r={15 * nodeScale}
              fill="#F7931A"
              className="glow-box"
            />
          );
        })}
      </svg>

      <div className="absolute-center" style={{ zIndex: 10, pointerEvents: 'none' }}>
        <h2 style={{ 
          fontSize: '70px', 
          backgroundColor: 'rgba(11, 14, 20, 0.8)', 
          padding: '20px 40px',
          borderRadius: '20px'
        }}>
          Powered by Cryptography
        </h2>
      </div>
    </AbsoluteFill>
  );
};
