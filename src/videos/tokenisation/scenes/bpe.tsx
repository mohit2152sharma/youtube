import {Layout, Rect, Txt, makeScene2D} from '@canvas-commons/2d';
import {
  ThreadGenerator,
  all,
  createRef,
  easeOutBack,
  sequence,
  waitFor,
} from '@canvas-commons/core';
import {Stat, heading, pop, setup} from '../../../shared/components';
import {Tile, show} from '../components';
import {applyMerge, labeller, occurrences, train} from '../bpe';
import {C, MONO, SANS, SENTENCE} from '../theme';

const enc = new TextEncoder();
const WORDS = SENTENCE.split(' ').map((w, i) => [...enc.encode(i ? ' ' + w : w)]);
const {merges} = train(WORDS);
const name = labeller(merges);
const colorOf = (id: number) => (id >= 256 ? C.bpe : id >= 128 ? C.bad : C.byte);

export default makeScene2D(function* (view) {
  const caption = setup(view);
  yield* heading(view, 'Approach 4 · Byte Pair Encoding', C.bpe);
  yield* caption(
    'The idea is simple: start with individual bytes and keep merging the most frequent adjacent pair.',
    2,
  );

  // Word rows, left-aligned in a fixed-width column.
  const rowsBox = createRef<Layout>();
  view.add(
    <Layout
      ref={rowsBox}
      x={-380}
      y={-20}
      width={1000}
      layout
      direction="column"
      alignItems="start"
      gap={22}
    />,
  );
  const rows: Layout[] = [];
  const tiles: Rect[][] = [];
  let words = WORDS.map(w => [...w]);
  for (const w of words) {
    const row = createRef<Layout>();
    rowsBox().add(<Layout ref={row} layout direction="row" gap={6} />);
    rows.push(row());
    const ts: Rect[] = [];
    for (const id of w) {
      const t = createRef<Rect>();
      row().add(<Tile refs={t} label={name(id)} id={id} color={colorOf(id)} size={28} />);
      t().opacity(0);
      ts.push(t());
    }
    tiles.push(ts);
  }
  yield* sequence(0.02, ...tiles.flat().map(t => pop(t, 0.25)));
  yield* caption(
    'Every word starts as its bytes. The space is kept at the start of each word, and 🐢 is 4 raw bytes.',
    2,
  );

  // Rules panel
  const rules = createRef<Rect>();
  view.add(
    <Rect
      ref={rules}
      x={620}
      y={-20}
      width={520}
      height={480}
      layout
      direction="column"
      gap={18}
      padding={30}
      radius={16}
      fill={C.panel}
      stroke={C.bpe}
      lineWidth={2}
      opacity={0}
    >
      <Txt text="merge rules" fontFamily={SANS} fontWeight={700} fontSize={32} fill={C.bpe} />
    </Rect>,
  );
  yield* rules().opacity(1, 0.5);

  const banner = createRef<Txt>();
  view.add(
    <Txt ref={banner} y={-330} text="" fontFamily={MONO} fontSize={34} fill={C.text} opacity={0} />,
  );

  for (const [k, m] of merges.entries()) {
    const [a, b] = m.pair;
    banner().text(
      `step ${k + 1}: ${show(name(a))} + ${show(name(b))}  (${a}, ${b})  seen ${m.count}×  →  ${m.id}`,
    );
    yield* banner().opacity(1, 0.3);

    const occ = words.map(w => occurrences(w, m.pair));
    const hits = occ.flatMap((is, r) => is.flatMap(i => [tiles[r][i], tiles[r][i + 1]]));
    yield* all(...hits.map(t => all(t.stroke(C.text, 0.3), t.scale(1.12, 0.3))));
    if (k === 0) yield* caption(`"l" followed by "o" is the most frequent pair: it appears ${m.count} times.`, 1.5);
    else if (k === 3)
      yield* caption('"lowe" + "r" was also tied at 2; we break ties by taking the pair that appeared first.', 2.5);
    else yield* waitFor(0.6);

    yield* all(...hits.map(t => all(t.scale(0, 0.25), t.opacity(0, 0.25))));
    const born: Rect[] = [];
    occ.forEach((is, r) => {
      for (const i of [...is].reverse()) {
        tiles[r][i].remove();
        tiles[r][i + 1].remove();
        const t = createRef<Rect>();
        rows[r].insert(<Tile refs={t} label={name(m.id)} id={m.id} color={C.bpe} size={28} />, i);
        t().scale(0);
        tiles[r].splice(i, 2, t());
        born.push(t());
      }
    });
    words = words.map(w => applyMerge(w, m.pair, m.id));

    const rule = createRef<Txt>();
    rules().add(
      <Txt
        ref={rule}
        text={`(${a}, ${b}) → ${m.id}   ${show(name(m.id))}`}
        fontFamily={MONO}
        fontSize={28}
        fill={C.text}
        opacity={0}
      />,
    );
    yield* all(
      ...born.map(t => t.scale(1, 0.4, easeOutBack)),
      rule().opacity(1, 0.4),
    );
    if (k === 1)
      yield* caption('New tokens can be built from earlier merges: low (257) is lo (256) + w (119).', 2);
    else yield* waitFor(0.6);
    yield* banner().opacity(0, 0.2);
  }

  banner().text('no pair appears more than once → stop');
  yield* banner().opacity(1, 0.4);
  yield* caption(
    'After step 4, no pair appears more than once, so we stop. Vocabulary: 256 bytes + 4 merges = 260.',
    2.5,
  );
  yield* caption(
    'BPE found the piece all four words share, "low", and learned "␣lowe" with the space built in.',
    2.5,
  );
  yield* caption(
    'The IDs are arbitrary: just the next unused number. Meaning comes from the merge rules, which is what the tokeniser saves.',
    3,
  );
  yield* banner().opacity(0, 0.3);

  // Decoding unfolds rules in reverse
  yield* all(rowsBox().opacity(0, 0.4));
  const decode = createRef<Layout>();
  view.add(
    <Layout ref={decode} x={-380} y={-20} layout direction="column" gap={24} alignItems="start" />,
  );
  const steps = [
    '259',
    '(32, 258)',
    '(32, (257, 101))',
    '(32, ((256, 119), 101))',
    '(32, (((108, 111), 119), 101))',
    '"␣" "l" "o" "w" "e"',
  ];
  yield* caption('Encoding applies the rules in order; decoding uses them in reverse, all the way down to bytes.');
  for (const [i, s] of steps.entries()) {
    const t = createRef<Txt>();
    decode().add(
      <Txt
        ref={t}
        text={(i ? '→ ' : '') + s}
        fontFamily={MONO}
        fontSize={34}
        fill={i === steps.length - 1 ? C.byte : C.text}
        opacity={0}
      />,
    );
    yield* t().opacity(1, 0.4);
    yield* waitFor(0.35);
  }
  yield* waitFor(1.5);
  yield* all(decode().opacity(0, 0.4), rules().opacity(0, 0.4));
  decode().remove();

  // Final encoding of the sentence
  rowsBox().y(-150);
  yield* rowsBox().opacity(1, 0.5);
  yield* caption('Here is our toy example after BPE tokenisation.', 1.5);

  const notes = [
    '← "low"',
    '← "␣lowe" + "r": the space costs nothing',
    '← shares "␣lowe" with "␣lower"',
    '← "␣" + "s" + "lowe" + "r"',
    '← seen only once, stays as raw bytes',
  ];
  const noteRefs: Txt[] = [];
  for (const [r, n] of notes.entries()) {
    const t = createRef<Txt>();
    rows[r].add(
      <Txt ref={t} text={n} fontFamily={SANS} fontSize={28} fill={C.muted} marginLeft={24} opacity={0} />,
    );
    noteRefs.push(t());
  }
  yield* sequence(0.5, ...noteRefs.map(t => t.opacity(1, 0.4)));
  yield* waitFor(1.5);

  const total = words.flat().length;
  const stats = createRef<Layout>();
  view.add(
    <Layout ref={stats} y={290} layout direction="row" gap={40}>
      <Stat label="tokens" value={String(total)} color={C.bpe} />
      <Stat label="ratio" value={`28/${total} ≈ ${(28 / total).toFixed(2)}`} color={C.good} />
      <Stat label="vocabulary" value={String(256 + merges.length)} color={C.good} />
    </Layout>,
  );
  const s = stats().children() as Rect[];
  s.forEach(x => x.opacity(0));
  yield* sequence(0.3, ...s.map(x => pop(x)) as ThreadGenerator[]);
  yield* caption(
    `${total} tokens, a ratio of about ${(28 / total).toFixed(2)}, and a vocabulary of just ${256 + merges.length}.`,
    3,
  );
});
