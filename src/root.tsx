import React from 'react';
import {Composition} from 'remotion';
import {RANK_CLIMB_TIMING, TextArenaRankClimb} from './TextArenaRankClimb';

export const Root: React.FC = () => (
  <Composition
    id="TextArenaRankClimb"
    component={TextArenaRankClimb}
    durationInFrames={RANK_CLIMB_TIMING.durationInFrames}
    fps={RANK_CLIMB_TIMING.fps}
    width={RANK_CLIMB_TIMING.width}
    height={RANK_CLIMB_TIMING.height}
  />
);
