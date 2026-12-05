import {Layout, Line, Rect, Txt, makeScene2D} from '@canvas-commons/2d';
import {all, createRef, sequence, waitFor} from '@canvas-commons/core';
import {heading, pop, setup} from '../../../shared/components';
import {BYTES, C, MONO, SANS, SENTENCE} from '../../../shared/theme';

export default makeScene2D(function* (view) {
  const caption = setup(view);
  yield* heading(view, 'Our toy example', C.text);

  const sent = createRef<Txt>();
  view.add(
    <Txt
      ref={sent}
      text={`"${SENTENCE}"`}
      y={-220}
      fontFamily={MONO}
      fontSize={72}
      fill={C.text}
      opacity={0}
    />,
  );
  yield* sent().opacity(1, 0.6);
  yield* caption("Let's start with a simple text.", 1.2);

  const bytes = createRef<Txt>();
  const note = createRef<Txt>();
  view.add(
    <>
      <Txt
        ref={bytes}
        text={`${BYTES.length} bytes in UTF-8`}
        y={-110}
        fontFamily={SANS}
        fontSize={40}
        fill={C.byte}
        opacity={0}
      />
      <Txt
        ref={note}
        text="(🐢 alone takes 4 bytes)"
        y={-55}
        fontFamily={SANS}
        fontSize={30}
        fill={C.muted}
        opacity={0}
      />
    </>,
  );
  yield* sequence(0.3, bytes().opacity(1, 0.5), note().opacity(1, 0.5));
  yield* caption(
    'Before exploring approaches, we need a metric to compare them.',
    1,
  );

  // Formula
  const formula = createRef<Layout>();
  view.add(
    <Layout
      ref={formula}
      y={130}
      layout
      direction="row"
      alignItems="center"
      gap={40}
      opacity={0}
    >
      <Txt
        text="compression ratio ="
        fontFamily={SANS}
        fontWeight={700}
        fontSize={60}
        fill={C.text}
      />
      <Layout layout direction="column" alignItems="center" gap={10}>
        <Txt text="bytes" fontFamily={MONO} fontSize={56} fill={C.byte} />
        <Rect width={230} height={5} fill={C.text} />
        <Txt text="tokens" fontFamily={MONO} fontSize={56} fill={C.char} />
      </Layout>
    </Layout>,
  );
  yield* pop(formula(), 0.5);
  yield* caption(
    'Compression ratio: number of bytes over number of tokens. How efficiently we encode text into tokens.',
    2.2,
  );

  const higher = createRef<Txt>();
  const arrow = createRef<Line>();
  view.add(
    <>
      <Line
        ref={arrow}
        points={[
          [520, 220],
          [520, 40],
        ]}
        stroke={C.good}
        lineWidth={8}
        endArrow
        arrowSize={22}
        end={0}
      />
      <Txt
        ref={higher}
        text="higher is better"
        x={520}
        y={270}
        fontFamily={SANS}
        fontWeight={700}
        fontSize={36}
        fill={C.good}
        opacity={0}
      />
    </>,
  );
  yield* all(arrow().end(1, 0.6), higher().opacity(1, 0.6));
  yield* caption(
    'Higher is better: the more we compress, the fewer tokens we need to run our computation.',
    2.5,
  );
});
