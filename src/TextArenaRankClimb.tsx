import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {PageChrome} from './components/PageChrome';
import {TableRow} from './components/TableRow';
import {BOARD_META, LEADERBOARD, QWEN_ROW} from './data/models';
import {BOARD_HEIGHT, BOARD_WIDTH, FIRST_ROW_Y, ROW_HEIGHT} from './theme';

/** Clamp both ends so extrapolated frames never overflow the design. */
const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const ease = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

type TransitionShape = {
  cameraScale: number;
  cameraX: number;
  cameraY: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  impactPulse: number;
  motionBlur: number;
  reveal: number;
  pageReveal: number;
  climb: number;
  entrance: number;
  impact: number;
  aliY: number;
  aliRank: number;
  shakeX: number;
  shakeY: number;
};

/**
 * All of the film's movement is derived from the frame number and a few
 * keyframed curves. Nothing depends on wall-clock time or browser animation
 * ticks, so every frame is deterministic.
 */
const useTimeline = (): TransitionShape => {
  const frame = useCurrentFrame();
  const {fps, height} = useVideoConfig();

  // Opening: the row and table enter from below with a soft spring.
  const entrance = spring({
    frame,
    fps,
    durationInFrames: 40,
    config: {damping: 15, stiffness: 155, mass: 0.75},
  });

  // 38 → 158: the featured row overtakes the leaderboard.
  const climb = ease(frame, 38, 158);

  // 158: the landing. A short, springy settle plus a camera shake.
  const impact = spring({
    frame: frame - 158,
    fps,
    durationInFrames: 28,
    config: {damping: 8, stiffness: 245, mass: 0.62},
  });

  // 178 → 230: the table stops moving, pulls back and reveals the page UI.
  const reveal = ease(frame, 178, 230);

  const rankFloat = interpolate(climb, [0, 1], [11, 2]);
  const aliRank = Math.max(2, Math.ceil(rankFloat));
  const aliY =
    interpolate(entrance, [0, 1], [FIRST_ROW_Y + 13 * ROW_HEIGHT, FIRST_ROW_Y + 10 * ROW_HEIGHT]) -
    climb * 9 * ROW_HEIGHT;

  // The table is wider than the 1080 px canvas. A perspective camera follows
  // the featured row so it stays near the middle of the screen.
  const cameraScale = interpolate(
    frame,
    [0, 28, 42, 158, 176, 230],
    [1.72, 1.58, 1.46, 1.4, 1.28, 0.76],
    {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)},
  );
  const boardTop = 150;
  const trackY = height * 0.52 - (boardTop + BOARD_HEIGHT / 2 + cameraScale * (aliY - BOARD_HEIGHT / 2));
  const cameraY = interpolate(reveal, [0, 1], [trackY, -120]);
  const cameraX = interpolate(frame, [0, 42, 158, 230], [360, 300, 190, 0], clamp);
  const rotateX = interpolate(frame, [0, 42, 158, 230], [57, 39, 24, 1.2], clamp);
  const rotateY = interpolate(frame, [0, 42, 158, 230], [-20, -13, -6, 0], clamp);
  const rotateZ = interpolate(frame, [0, 42, 158, 230], [-5.6, -3.2, -1.3, 0], clamp);

  // Impact pulse: 156 → 163 ramps up, then decays through 181. The sine terms
  // turn that pulse into a tiny horizontal/vertical camera shake.
  const impactPulse = interpolate(frame, [156, 163, 170, 181], [0, 1, 0.24, 0], clamp);
  const shakeX = Math.sin(frame * 2.9) * impactPulse * 17;
  const shakeY = Math.sin(frame * 3.7 + 0.6) * impactPulse * 10;

  // Motion blur is strongest while the camera is whipping into its opening 3D
  // pose (and briefly again on the landing).
  const motionBlur = interpolate(
    frame,
    [0, 5, 18, 34, 153, 162, 171],
    [17, 12, 1.5, 0, 0, 5.5, 0],
    clamp,
  );

  const pageReveal = interpolate(frame, [184, 225], [0.12, 1], clamp);

  return {
    cameraScale,
    cameraX,
    cameraY,
    rotateX,
    rotateY,
    rotateZ,
    impactPulse,
    motionBlur,
    reveal,
    pageReveal,
    climb,
    entrance,
    impact,
    aliY,
    aliRank,
    shakeX,
    shakeY,
  };
};

export const TextArenaRankClimb: React.FC = () => {
  const frame = useCurrentFrame();
  const {width} = useVideoConfig();
  const t = useTimeline();

  return (
    <AbsoluteFill style={{background: '#e9e7e2', overflow: 'hidden', color: '#34312e'}}>
      <div
        style={{
          position: 'absolute',
          inset: -80,
          background: 'radial-gradient(circle at 50% 46%, #fffefa 0%, #ece9e3 66%, #d9d5ce 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1800,
          perspectiveOrigin: '50% 48%',
          filter: `blur(${t.motionBlur}px)`,
          transform: `translate3d(${t.shakeX}px,${t.shakeY}px,0)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: (width - BOARD_WIDTH) / 2,
            top: 150,
            width: BOARD_WIDTH,
            height: BOARD_HEIGHT,
            transformOrigin: '50% 50%',
            transformStyle: 'preserve-3d',
            transform: `translate3d(${t.cameraX}px,${t.cameraY}px,0) scale(${t.cameraScale}) rotateX(${t.rotateX}deg) rotateY(${t.rotateY}deg) rotateZ(${t.rotateZ}deg)`,
          }}
        >
          {/* The table slab behind the content gives the 3D pose some depth. */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: '#fffefd',
              border: '1px solid #e8e5df',
              boxShadow: '0 54px 100px rgba(54,47,38,.24)',
              transform: 'translateZ(-20px)',
            }}
          />

          <PageChrome opacity={t.pageReveal} />

          {LEADERBOARD.map((model) => {
            // The featured row reaches a competitor at passAt. Seven frames
            // before and after that instant, the competitor eases one row down.
            const passAt = model.rank === 1 ? 999 : 38 + ((11 - model.rank) / 9) * 120;
            const displacement = ease(frame, passAt - 7, passAt + 8);
            const y = FIRST_ROW_Y + (model.rank - 1) * ROW_HEIGHT + displacement * ROW_HEIGHT;
            const distance = Math.abs(y - t.aliY);
            const blur =
              (1 - t.reveal) *
              Math.max(0, Math.min(4.2, (distance - 90) / 165));

            return (
              <TableRow
                key={model.lab}
                {...model}
                rank={model.rank + (displacement > 0.5 ? 1 : 0)}
                y={y}
                opacity={interpolate(distance, [80, 440, 850], [0.92, 0.54, 0.18], clamp) * (1 - t.reveal) + t.reveal}
                blur={blur}
              />
            );
          })}

          {/* Two blurred echo rows trail the featured row during the opening. */}
          {frame < 36
            ? [1, 2].map((trail) => (
                <div
                  key={trail}
                  style={{
                    position: 'absolute',
                    left: 46,
                    top: t.aliY + trail * 76,
                    width: 1408,
                    height: ROW_HEIGHT,
                    border: '2px solid rgba(47,177,96,.23)',
                    borderRadius: 12,
                    background: 'rgba(81,221,128,.08)',
                    opacity: (1 - t.entrance) * (0.4 / trail),
                    filter: `blur(${3 + trail * 3}px)`,
                    transform: `translateZ(${54 + trail * 8}px)`,
                  }}
                />
              ))
            : null}

          {/* Featured row: Alibaba / qwen3.8-max. */}
          <TableRow
            {...QWEN_ROW}
            rank={t.aliRank}
            y={t.aliY}
            opacity={interpolate(frame, [0, 4], [0, 1], clamp)}
            blur={0}
            active
            z={interpolate(t.impact, [0, 1], [74, 0], clamp)}
            impact={t.impact}
            barProgress={interpolate(frame, [25, 158], [0.05, 1], clamp)}
          />

          {/* Green outline flash on the final row position. */}
          <div
            style={{
              position: 'absolute',
              left: 56,
              top: FIRST_ROW_Y + ROW_HEIGHT - 8,
              width: 1388,
              height: ROW_HEIGHT + 16,
              border: '3px solid rgba(45,181,96,.72)',
              borderRadius: 16,
              opacity: t.impactPulse * 0.82,
              boxShadow: '0 0 54px rgba(46,186,97,.42)',
              transform: `translateZ(${14 * (1 - t.impact)}px) scale(${1 + t.impactPulse * 0.035})`,
            }}
          />
        </div>
      </div>

      {/* Vignette and an impact glow are laid over the 3D scene. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `radial-gradient(circle at 50% 48%, transparent 30%, rgba(67,58,48,${interpolate(t.reveal, [0, 1], [0.48, 0.12], clamp)}) 100%)`,
          mixBlendMode: 'multiply',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: t.impactPulse * 0.3,
          background: 'radial-gradient(circle at 52% 29%, rgba(76,230,128,.7), transparent 28%)',
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};

export const RANK_CLIMB_TIMING = {
  durationInFrames: 240,
  fps: 30,
  width: 1080,
  height: 1920,
  events: {
    entranceEnd: 40,
    climbStart: 38,
    climbEnd: 158,
    impactFrame: 158,
    pullbackStart: 178,
    pullbackEnd: 230,
    pageRevealStart: 184,
    pageRevealEnd: 225,
  },
} as const;

export const RANK_CLIMB_BOARD = {
  width: BOARD_WIDTH,
  height: BOARD_HEIGHT,
  rowHeight: ROW_HEIGHT,
  firstRowY: FIRST_ROW_Y,
  meta: BOARD_META,
} as const;
