import {Layout, Line, Rect, Txt, makeScene2D} from '@canvas-commons/2d';
import {
  all,
  createRef,
  createRefArray,
  easeInOutCubic,
  sequence,
  waitFor,
} from '@canvas-commons/core';
import {Bullet, Stat, heading, pop, setup} from '../../../shared/components';
import {Tile} from '../components';
import {BYTES, C, MONO, SANS, SENTENCE} from '../theme';

const WORDS = SENTENCE.split(' ');

export default makeScene2D(function* (view) {
  const caption = setup(view);
  yield* heading(view, 'Approach 3 · Word-level', C.word);
  yield* caption('We can split by space and treat each word as a token.');

  // Vocabulary panel
  const vocab = createRef<Rect>();
  view.add(
    <Rect
      ref={vocab}
      x={640}
      y={-60}
      layout
      direction="column"
      gap={10}
      padding={[24, 36]}
      radius={16}
      fill={C.panel}
      stroke={C.word}
      lineWidth={2}
      opacity={0}
    >
      <Txt text="vocabulary" fontFamily={SANS} fontWeight={700} fontSize={32} fill={C.word} />
      {['UNKNOWN', ...WORDS].map((w, i) => (
        <Txt
          text={`${w.padEnd(8)} → ${i}`}
          fontFamily={MONO}
          fontSize={32}
          fill={i === 0 ? C.muted : C.text}
        />
      ))}
    </Rect>,
  );

  const tiles = createRefArray<Rect>();
  const row = createRef<Layout>();
  view.add(
    <Layout ref={row} x={-230} y={-220} layout direction="row" gap={18}>
      {WORDS.map((w, i) => (
        <Tile refs={tiles} label={w} id={i + 1} color={C.word} size={44} />
      ))}
    </Layout>,
  );
  tiles.forEach(t => t.opacity(0));
  yield* sequence(0.15, ...tiles.map(t => pop(t, 0.35)));
  yield* vocab().opacity(1, 0.5);
  yield* caption('The vocabulary is every distinct word we have seen, with 0 reserved for UNKNOWN.', 2);

  const stats = createRef<Layout>();
  view.add(
    <Layout ref={stats} x={-230} y={-20} layout direction="row" gap={40}>
      <Stat label="tokens" value={String(WORDS.length)} color={C.word} />
      <Stat label="ratio" value={`${BYTES.length}/${WORDS.length} = ${(BYTES.length / WORDS.length).toFixed(1)}`} color={C.good} />
    </Layout>,
  );
  const s = stats().children() as Rect[];
  s.forEach(x => x.opacity(0));
  yield* sequence(0.3, ...s.map(x => pop(x)));
  yield* caption('Compression ratio: 28 / 5 = 5.6. Is it all better? Not really.', 2);
  yield* stats().opacity(0, 0.4);
  stats().remove();

  // Unknown word
  const unk = createRef<Layout>();
  view.add(
    <Layout ref={unk} x={-230} y={0} layout direction="row" gap={30} alignItems="center" opacity={0}>
      <Txt text={'"lowly"'} fontFamily={MONO} fontSize={48} fill={C.text} />
      <Txt text="→" fontFamily={SANS} fontSize={48} fill={C.muted} />
      <Tile label="UNKNOWN" id={0} color={C.bad} size={40} />
    </Layout>,
  );
  yield* unk().opacity(1, 0.5);
  yield* caption('Any word not in the vocabulary, like "lowly", becomes UNKNOWN, and its meaning is lost.', 2.2);
  yield* unk().opacity(0, 0.4);
  unk().remove();

  // Related words get unrelated IDs
  const notes = [
    {i: 1, text: '"low" + "er"'},
    {i: 2, text: '"low" + "est"'},
    {i: 3, text: 'contains "lower"'},
  ];
  const noteRefs = createRefArray<Txt>();
  const lines = createRefArray<Line>();
  for (const n of notes) {
    const tile = tiles[n.i];
    const p = tile.position().add(row().position());
    view.add(
      <>
        <Line
          ref={lines}
          points={[
            [p.x, p.y + 60],
            [p.x, p.y + 130 + n.i * 50],
          ]}
          stroke={C.bad}
          lineWidth={3}
          end={0}
        />
        <Txt
          ref={noteRefs}
          x={p.x}
          y={p.y + 160 + n.i * 50}
          text={n.text}
          fontFamily={MONO}
          fontSize={28}
          fill={C.bad}
          opacity={0}
        />
      </>,
    );
  }
  yield* sequence(
    0.4,
    ...notes.map((_, k) => all(lines[k].end(1, 0.4), noteRefs[k].opacity(1, 0.4))),
  );
  yield* caption('Related words get unrelated IDs: "lower" (2) has nothing to do with "low" (1).', 2.5);
  yield* all(...lines.map(l => l.opacity(0, 0.4)), ...noteRefs.map(n => n.opacity(0, 0.4)));

  const b1 = createRef<Layout>();
  const b2 = createRef<Layout>();
  view.add(
    <Layout x={-230} y={60} layout direction="column" gap={36} alignItems="start">
      <Bullet refs={b1} color={C.bad} text="Vocabulary is unbounded: every word in every language" />
      <Bullet refs={b2} color={C.bad} text="Typos and unseen words → UNKNOWN" />
    </Layout>,
  );
  yield* b1().opacity(1, 0.4);
  yield* caption('We are back to the vocabulary-size problem, and many words are rare.', 2);
  yield* b2().opacity(1, 0.4);
  yield* waitFor(1.5);

  // Spectrum: bytes <-> words
  yield* all(...view.children().slice(2).map(c => c.opacity(0, 0.5)));

  const bar = createRef<Line>();
  const mid = createRef<Txt>();
  const knob = createRef<Rect>();
  view.add(
    <>
      <Line
        ref={bar}
        points={[
          [-700, 0],
          [700, 0],
        ]}
        stroke={C.muted}
        lineWidth={6}
        end={0}
      />
      <Txt x={-700} y={-70} text="bytes" fontFamily={SANS} fontWeight={700} fontSize={48} fill={C.byte} />
      <Txt x={-700} y={70} text="vocab too small" fontFamily={SANS} fontSize={30} fill={C.muted} />
      <Txt x={700} y={-70} text="words" fontFamily={SANS} fontWeight={700} fontSize={48} fill={C.word} />
      <Txt x={700} y={70} text="vocab too big" fontFamily={SANS} fontSize={30} fill={C.muted} />
      <Rect ref={knob} size={0} radius={16} fill={C.bpe} />
      <Txt ref={mid} y={-90} text="something in the middle?" fontFamily={SANS} fontWeight={700} fontSize={44} fill={C.bpe} opacity={0} />
    </>,
  );
  yield* bar().end(1, 0.8, easeInOutCubic);
  yield* caption('Bytes give us too small a vocabulary; words give us too big a vocabulary.', 1.5);
  yield* all(knob().size(40, 0.5), mid().opacity(1, 0.5));
  yield* caption('We need something in the middle.', 2);
});
