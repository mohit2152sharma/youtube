import {Grid, Layout, Rect, Txt, makeScene2D} from '@canvas-commons/2d';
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
import {BYTES, C, CHARS, MONO, SANS} from '../theme';

export default makeScene2D(function* (view) {
  const caption = setup(view);
  yield* heading(view, 'Approach 2 · Byte-level', C.byte);
  yield* caption('Next idea: represent each byte with one token.');

  // Start from the character tiles, then split the emoji into its bytes.
  const tiles = createRefArray<Rect>();
  const row = createRef<Layout>();
  view.add(
    <Layout ref={row} y={-250} layout direction="row" gap={6} wrap="wrap" width={1800} justifyContent="center">
      {CHARS.map(ch => (
        <Tile refs={tiles} label={ch} id={ch.codePointAt(0)!} color={C.byte} size={30} />
      ))}
    </Layout>,
  );
  tiles.forEach(t => t.opacity(0));
  yield* sequence(0.03, ...tiles.map(t => pop(t, 0.25)));
  yield* waitFor(0.5);

  const turtle = tiles[tiles.length - 1];
  yield* all(turtle.stroke(C.bad, 0.3), turtle.scale(1.2, 0.3));
  yield* caption('Every ASCII character is one byte, but 🐢 takes 4 bytes in UTF-8.', 1);
  yield* all(turtle.scale(0, 0.3), turtle.opacity(0, 0.3));
  turtle.remove();
  const parts = createRefArray<Rect>();
  for (const b of BYTES.slice(CHARS.length - 1)) {
    row().add(<Tile refs={parts} label="🐢" id={b} color={C.bad} size={30} />);
  }
  parts.forEach(p => p.scale(0));
  yield* sequence(0.12, ...parts.map(p => pop(p, 0.3)));
  yield* caption('One emoji, 4 tokens: [240, 159, 144, 162].', 1.5);

  const stats = createRef<Layout>();
  view.add(
    <Layout ref={stats} y={-60} layout direction="row" gap={40}>
      <Stat label="tokens" value={String(BYTES.length)} color={C.byte} />
      <Stat label="ratio" value="1.0" color={C.bad} />
      <Stat label="vocabulary" value="256 = 2⁸" color={C.good} />
    </Layout>,
  );
  const s = stats().children() as Rect[];
  s.forEach(x => x.opacity(0));
  yield* pop(s[0]);
  yield* pop(s[1]);
  yield* caption("Compression ratio is exactly 1. We didn't compress anything.", 1.5);
  yield* pop(s[2]);
  yield* caption('But the vocabulary is tiny: 256, because each byte is 8 bits. The catch: sequences get longer.', 2);

  yield* all(stats().opacity(0, 0.4));
  stats().remove();

  const q = createRef<Txt>();
  view.add(
    <Txt
      ref={q}
      text="Is a longer sequence a bad thing?"
      y={-90}
      fontFamily={SANS}
      fontWeight={700}
      fontSize={48}
      fill={C.text}
      opacity={0}
    />,
  );
  yield* q().opacity(1, 0.5);
  yield* caption('As it turns out, yes.', 0.8);

  // Attention N×N grid
  const grid = createRef<Grid>();
  const gridBox = createRef<Rect>();
  const nLabel = createRef<Txt>();
  const n = createRef<Txt>();
  view.add(
    <>
      <Rect ref={gridBox} x={-560} y={170} size={0} stroke={C.byte} lineWidth={3} clip>
        <Grid ref={grid} size={1000} spacing={20} stroke={C.byte} lineWidth={1} opacity={0.6} />
      </Rect>
      <Txt
        ref={nLabel}
        x={-560}
        y={340}
        text="attention: N × N"
        fontFamily={MONO}
        fontSize={28}
        fill={C.text}
        opacity={0}
      />
      <Txt ref={n} x={-560} y={170} text="" fontFamily={MONO} fontWeight={700} fontSize={40} fill={C.text} />
    </>,
  );
  yield* all(gridBox().size(100, 0.6), nLabel().opacity(1, 0.6));
  n().text('N=5');
  yield* waitFor(0.4);
  n().text('');
  yield* gridBox().size(280, 1.4, easeInOutCubic);
  n().text('N=28');
  yield* waitFor(0.3);

  const b1 = createRef<Layout>();
  const b2 = createRef<Layout>();
  const b3 = createRef<Layout>();
  view.add(
    <Layout x={200} y={170} layout direction="column" gap={40} alignItems="start">
      <Bullet refs={b1} color={C.bad} text="Attention cost grows as N²" />
      <Bullet refs={b2} color={C.bad} text="The context window fills up faster" />
      <Bullet refs={b3} color={C.bad} text="Generating text is slower" />
    </Layout>,
  );
  yield* b1().opacity(1, 0.4);
  yield* caption('The attention computation grows by N², where N is the number of tokens.', 2);
  yield* b2().opacity(1, 0.4);
  yield* caption('The context window fills faster.', 1.2);
  yield* b3().opacity(1, 0.4);
  yield* caption('And token generation is slower.', 1.8);
});
