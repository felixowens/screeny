import React from 'react';
import { Composition } from 'remotion';
import { ScreenyDemo, type ScreenyDemoProps } from './ScreenyDemo';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './tokens';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ScreenyDemo"
      component={ScreenyDemo as React.FC<ScreenyDemoProps>}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ stamp: false }}
    />
  );
};
