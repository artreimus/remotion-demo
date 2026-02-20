import { Composition } from 'remotion';
import { Main } from './Main';
import { BitcoinVideo } from './BitcoinVideo';
import { FPS, DURATION_IN_FRAMES, WIDTH, HEIGHT } from './constants';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="EthereumExplainer"
        component={Main}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BitcoinExplainer"
        component={BitcoinVideo}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
