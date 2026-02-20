import { Series } from 'remotion';
import { Intro } from './scenes/Intro';
import { WhatIsEth } from './scenes/WhatIsEth';
import { ProofOfStake } from './scenes/ProofOfStake';
import { Ecosystem } from './scenes/Ecosystem';
import { Conclusion } from './scenes/Conclusion';
import { FPS } from './constants';

export const Main: React.FC = () => {
  return (
    <div style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
      <Series>
        <Series.Sequence durationInFrames={5 * FPS}>
          <Intro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={7 * FPS}>
          <WhatIsEth />
        </Series.Sequence>
        <Series.Sequence durationInFrames={7 * FPS}>
          <ProofOfStake />
        </Series.Sequence>
        <Series.Sequence durationInFrames={7 * FPS}>
          <Ecosystem />
        </Series.Sequence>
        <Series.Sequence durationInFrames={4 * FPS}>
          <Conclusion />
        </Series.Sequence>
      </Series>
    </div>
  );
};
