import type {ReactNode} from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SANS} from './theme';

/** Full-frame background in the base palette. */
export function Background({children}: {children?: ReactNode}) {
  return (
    <AbsoluteFill style={{backgroundColor: C.bg, color: C.text, fontFamily: SANS}}>
      {children}
    </AbsoluteFill>
  );
}

/** Title near the top that springs in, starting `delay` frames into the scene. */
export function Heading({text, color, delay = 0}: {text: string; color: string; delay?: number}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({frame: frame - delay, fps, config: {damping: 12}});
  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        width: '100%',
        textAlign: 'center',
        fontSize: 64,
        fontWeight: 700,
        color,
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [0.9, 1])})`,
      }}
    >
      {text}
    </div>
  );
}

/** Caption at the bottom that fades in, starting `delay` frames into the scene. */
export function Caption({text, delay = 0}: {text: string; delay?: number}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: 110,
        right: 110,
        textAlign: 'center',
        fontSize: 34,
        color: C.muted,
        opacity,
      }}
    >
      {text}
    </div>
  );
}
