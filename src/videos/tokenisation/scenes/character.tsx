import {Layout, Rect, Txt, makeScene2D} from '@canvas-commons/2d';
import {
  all,
  createRef,
  createRefArray,
  easeOutCubic,
  sequence,
  waitFor,
} from '@canvas-commons/core';
import {Bullet, Stat, heading, pop, setup} from '../../../shared/components';
import {Tile} from '../components';
import {BYTES, C, CHARS, MONO, SANS, SENTENCE} from '../theme';

export default makeScene2D(function* (view) {
  const caption = setup(view);
  yield* heading(view, 'Approach 1 · Character-level', C.char);

  const sent = createRef<Txt>();
  view.add(
    <Txt
      ref={sent}
      text={`"${SENTENCE}"`}
      y={-310}
      fontFamily={MONO}
      fontSize={52}
      fill={C.muted}
      opacity={0}
    />,
  );
  yield* sent().opacity(1, 0.4);
  yield* caption('The first idea that comes to mind: split the text into characters.');

  const tiles = createRefArray<Rect>();
  const row = createRef<Layout>();
  view.add(
    <Layout ref={row} y={-160} layout direction="row" gap={6} wrap="wrap" width={1800} justifyContent="center">
      {CHARS.map(ch => (
        <Tile refs={tiles} label={ch} id={ch.codePointAt(0)!} color={C.char} size={32} />
      ))}
    </Layout>,
  );
  tiles.forEach(t => t.opacity(0));
  yield* sequence(0.06, ...tiles.map(t => pop(t, 0.3)));
  yield* caption(
    "Each character's Unicode code point becomes its token ID. The emoji is a single token.",
    1,
  );
  const turtle = tiles[tiles.length - 1];
  yield* turtle.scale(1.25, 0.3).to(1, 0.3);
  yield* waitFor(0.6);

  const stats = createRef<Layout>();
  const ratio = (BYTES.length / CHARS.length).toFixed(2);
  view.add(
    <Layout ref={stats} y={30} layout direction="row" gap={40}>
      <Stat label="tokens" value={String(CHARS.length)} color={C.char} />
      <Stat label="bytes" value={String(BYTES.length)} color={C.byte} />
      <Stat label="ratio" value={`≈ ${ratio}`} color={C.text} />
      <Stat label="vocabulary" value="~150k" color={C.bad} />
    </Layout>,
  );
  const statItems = stats().children() as Rect[];
  statItems.forEach(s => s.opacity(0));
  yield* sequence(0.25, ...statItems.map(s => pop(s)));
  yield* caption(
    `25 tokens for 28 bytes: a ratio of about ${ratio}. Barely better than no compression at all.`,
    2,
  );
  yield* caption('And the vocabulary is huge: Unicode defines ~150k+ characters.', 1.5);

  // Why is a large vocabulary bad?
  yield* all(stats().opacity(0, 0.4), stats().y(60, 0.4));
  stats().remove();

  const q = createRef<Txt>();
  view.add(
    <Txt
      ref={q}
      text="Is a large vocabulary a bad thing?"
      y={-10}
      fontFamily={SANS}
      fontWeight={700}
      fontSize={48}
      fill={C.text}
      opacity={0}
    />,
  );
  yield* q().opacity(1, 0.5);
  yield* caption('As it turns out, yes.', 0.8);

  // Embedding table visual
  const table = createRef<Rect>();
  const tableLabel = createRef<Txt>();
  view.add(
    <>
      <Rect
        ref={table}
        x={-600}
        y={220}
        width={180}
        height={0}
        fill={C.char}
        opacity={0.35}
        stroke={C.char}
        lineWidth={3}
        radius={6}
      />
      <Txt
        ref={tableLabel}
        x={-600}
        y={220}
        text={'embedding table\nvocab_size × d_model'}
        fontFamily={MONO}
        fontSize={26}
        fill={C.text}
        textAlign="center"
        opacity={0}
      />
    </>,
  );

  const b1 = createRef<Layout>();
  const b2 = createRef<Layout>();
  const b3 = createRef<Layout>();
  view.add(
    <Layout x={160} y={210} layout direction="column" gap={36} alignItems="start">
      <Bullet refs={b1} color={C.bad} text="Many characters are rare → learned poorly" />
      <Bullet refs={b2} color={C.bad} text="More memory: vocab_size × d_model embeddings" />
      <Bullet refs={b3} color={C.bad} text="More compute: score ~150k options at every position" />
    </Layout>,
  );

  yield* b1().opacity(1, 0.4);
  yield* caption(
    "With a large vocabulary many characters are rare, and the model doesn't learn rare tokens well.",
    2,
  );
  yield* all(
    b2().opacity(1, 0.4),
    table().height(300, 0.9, easeOutCubic),
    tableLabel().opacity(1, 0.6),
  );
  yield* caption('A larger vocabulary also means more memory: the input embedding table is vocab_size × d_model.', 2);
  yield* b3().opacity(1, 0.4);
  yield* caption(
    'And more computation at the output, where the model scores every one of ~150k characters at every position.',
    2.5,
  );
});
