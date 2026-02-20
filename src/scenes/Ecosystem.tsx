import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneLayout } from '../components/SceneLayout';
import { CinematicText } from '../components/CinematicText';

export const Ecosystem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { title: 'DeFi', color: '#FFD700', desc: 'Finance for everyone, everywhere.' },
    { title: 'NFTs', color: '#00BFFF', desc: 'A new era for digital ownership.' },
    { title: 'Layer 2s', color: '#7FFF00', desc: 'Scaling Ethereum to millions.' },
  ];

  return (
    <SceneLayout>
      <div style={{ height: 160, display: 'flex', justifyContent: 'center' }}>
        {frame > 15 && (
          <CinematicText 
            text="VIBRANT ECOSYSTEM" 
            style={{ fontSize: 90, fontWeight: 900, color: 'white' }} 
          />
        )}
      </div>

      <div style={{ marginTop: 80, display: 'flex', gap: 30, justifyContent: 'center' }}>
        {cards.map((card, i) => {
          const cardFrame = frame - (45 + i * 15);
          const opacity = interpolate(cardFrame, [0, 30], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          
          const y = interpolate(cardFrame, [0, 30], [40, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          // Floating animation
          const float = Math.sin((frame + i * 40) / 20) * 8;

          return (
            <div 
              key={i}
              className="glass-card" 
              style={{ 
                width: 280, 
                opacity, 
                transform: `translateY(${y + float}px)`,
                borderColor: `${card.color}40`,
                boxShadow: `0 0 30px ${card.color}20`,
              }}
            >
              <h2 style={{ color: card.color, fontSize: 40, fontWeight: 900, marginBottom: 20 }}>{card.title}</h2>
              <p style={{ fontSize: 22, lineHeight: 1.5, color: 'rgba(255, 255, 255, 0.7)' }}>{card.desc}</p>
            </div>
          );
        })}
      </div>
    </SceneLayout>
  );
};
