import type {FC} from 'react';
import {Composition, Series} from 'remotion';
import {Intro} from './scenes/intro';

const FPS = 30;

/** Scenes in playback order, each with its length in frames. */
const SCENES: {Scene: FC; durationInFrames: number}[] = [{Scene: Intro, durationInFrames: 3 * FPS}];

function Video() {
  return (
    <Series>
      {SCENES.map(({Scene, durationInFrames}, i) => (
        <Series.Sequence key={i} durationInFrames={durationInFrames}>
          <Scene />
        </Series.Sequence>
      ))}
    </Series>
  );
}

/** Compositions for this video; the id is what `bun run render <id>` takes. */
export default function Compositions() {
  return (
    <Composition
      id="__NAME__"
      component={Video}
      durationInFrames={SCENES.reduce((sum, s) => sum + s.durationInFrames, 0)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
}
