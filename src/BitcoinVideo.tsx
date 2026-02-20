import { AbsoluteFill, Sequence, Audio, useVideoConfig } from 'remotion';
import { TitleScene } from './components/TitleScene';
import { DescriptionScene } from './components/DescriptionScene';
import { NetworkScene } from './components/NetworkScene';
import { OutroScene } from './components/OutroScene';

export const BitcoinVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  // Total duration: 450 frames (15 seconds)
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0E14' }}>
      <Sequence from={0} durationInFrames={120}>
        <TitleScene />
      </Sequence>
      
      <Sequence from={120} durationInFrames={120}>
        <DescriptionScene />
      </Sequence>
      
      <Sequence from={240} durationInFrames={120}>
        <NetworkScene />
      </Sequence>
      
      <Sequence from={360} durationInFrames={90}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
