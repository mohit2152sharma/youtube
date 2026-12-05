import {Layout, Rect, Txt, makeScene2D} from '@canvas-commons/2d';
import {all, createRef, sequence, waitFor} from '@canvas-commons/core';
import {heading, setup} from '../../../shared/components';
import {C, MONO, SANS} from '../../../shared/theme';

const COLS = [
  {title: 'Approach', w: 260},
  {title: 'Tokens', w: 140},
  {title: 'Ratio', w: 140},
  {title: 'Vocab', w: 240},
  {title: 'Related words share pieces?', w: 470},
  {title: 'New words', w: 420},
];
const ROWS = [
  {color: C.char, cells: ['Character', '25', '1.12', '~150k', 'only single characters', 'fine, but huge vocab']},
  {color: C.byte, cells: ['Byte', '28', '1.0', '256', 'only single bytes', 'fine, but long sequences']},
  {color: C.word, cells: ['Word', '5', '5.6', 'unbounded', 'no: unrelated IDs', 'UNKNOWN']},
  {color: C.bpe, cells: ['BPE', '15', '1.87', '260', 'yes: low, lowe, ␣lowe', 'smaller pieces, never UNKNOWN']},
];

function Row({cells, color, header}: {cells: string[]; color: string; header?: boolean}) {
  return (
    <Rect
      layout
      direction="row"
      alignItems="center"
      fill={header ? 'transparent' : C.panel}
      radius={10}
      padding={[16, 0]}
      opacity={0}
    >
      {cells.map((c, i) => (
        <Layout width={COLS[i].w} paddingLeft={20}>
          <Txt
            text={c}
            fontFamily={i === 0 || header ? SANS : MONO}
            fontWeight={i === 0 || header ? 700 : 400}
            fontSize={header ? 26 : 30}
            fill={header ? C.muted : i === 0 ? color : C.text}
          />
        </Layout>
      ))}
    </Rect>
  );
}

export default makeScene2D(function* (view) {
  const caption = setup(view);
  yield* heading(view, 'Side by side', C.text);

  const table = createRef<Layout>();
  view.add(
    <Layout ref={table} y={-80} layout direction="column" gap={14}>
      <Row header cells={COLS.map(c => c.title)} color={C.muted} />
      {ROWS.map(r => (
        <Row cells={r.cells} color={r.color} />
      ))}
    </Layout>,
  );
  const rows = table().children() as Rect[];
  yield* rows[0].opacity(1, 0.4);
  yield* caption('Putting all four approaches side by side on our toy example.');
  yield* sequence(0.6, ...rows.slice(1).map(r => r.opacity(1, 0.5)));
  yield* waitFor(1);

  const bpe = rows[4];
  yield* all(
    bpe.stroke(C.bpe, 0.4),
    bpe.lineWidth(3, 0.4),
    ...rows.slice(1, 4).map(r => r.opacity(0.45, 0.4)),
  );
  yield* caption(
    'BPE kept the vocabulary small (260) and still cut the tokens from 28 bytes to 15.',
    2.5,
  );

  const big = createRef<Txt>();
  view.add(
    <Txt
      ref={big}
      y={260}
      text="GPT-2: ~4 bytes per token on English"
      fontFamily={SANS}
      fontWeight={700}
      fontSize={52}
      fill={C.good}
      opacity={0}
    />,
  );
  yield* caption(
    'With a larger corpus there are enough repeated pairs to keep merging: tens of thousands of tokens, and common words become single tokens.',
    3,
  );
  yield* big().opacity(1, 0.6);
  yield* caption('That pushes the compression ratio much higher.', 3);

  yield* all(...view.children().slice(1).map(c => c.opacity(0, 0.8)));
  const end = createRef<Txt>();
  view.add(
    <Txt
      ref={end}
      text="montepy.in/posts/tokenisation"
      fontFamily={MONO}
      fontSize={48}
      fill={C.muted}
      opacity={0}
    />,
  );
  yield* end().opacity(1, 0.8);
  yield* waitFor(2.5);
});
