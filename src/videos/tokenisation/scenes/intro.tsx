import {Circle, Line, Rect, Txt, makeScene2D} from '@canvas-commons/2d';
import {
  all,
  createRef,
  easeInOutCubic,
  sequence,
  waitFor,
} from '@canvas-commons/core';
import {setup} from '../../../shared/components';
import {C, MONO, SANS} from '../../../shared/theme';

export default makeScene2D(function* (view) {
  const caption = setup(view);

  // Title card
  const title = createRef<Txt>();
  const sub = createRef<Txt>();
  view.add(
    <Txt
      ref={title}
      text="Tokenisation"
      fontFamily={SANS}
      fontWeight={800}
      fontSize={140}
      fill={C.text}
      opacity={0}
    />,
  );
  view.add(
    <Txt
      ref={sub}
      text="turning text into numbers, and back"
      y={110}
      fontFamily={SANS}
      fontSize={44}
      fill={C.muted}
      opacity={0}
    />,
  );
  yield* sequence(0.3, title().opacity(1, 0.8), sub().opacity(1, 0.8));
  yield* waitFor(1.5);
  yield* all(title().opacity(0, 0.5), sub().opacity(0, 0.5));

  // Neural network only understands numbers
  const net = createRef<Rect>();
  const nodes = [-1, 0, 1].flatMap(col =>
    [-1, 0, 1].map(row => ({x: col * 110, y: row * 90})),
  );
  view.add(
    <Rect
      ref={net}
      x={300}
      width={420}
      height={360}
      radius={24}
      fill={C.panel}
      stroke={C.bpe}
      lineWidth={3}
      opacity={0}
    >
      {nodes.flatMap(a =>
        nodes
          .filter(b => b.x === a.x + 110)
          .map(b => (
            <Line
              points={[
                [a.x, a.y],
                [b.x, b.y],
              ]}
              stroke={C.muted}
              lineWidth={1.5}
              opacity={0.5}
            />
          )),
      )}
      {nodes.map(n => (
        <Circle x={n.x} y={n.y} size={34} fill={C.bpe} />
      ))}
      <Txt
        text="neural network"
        y={210}
        fontFamily={SANS}
        fontSize={30}
        fill={C.muted}
      />
    </Rect>,
  );
  yield* net().opacity(1, 0.6);
  yield* caption('Neural networks understand one and only one thing: numbers.', 1.5);

  const nums = createRef<Txt>();
  view.add(
    <Txt
      ref={nums}
      text="[ 0.12, 7, 42, 3.5, … ]"
      x={-560}
      fontFamily={MONO}
      fontSize={40}
      fill={C.good}
      opacity={0}
    />,
  );
  yield* nums().opacity(1, 0.4);
  yield* all(nums().x(300, 1.2, easeInOutCubic), nums().opacity(0, 1.2, t => t * t * t));
  nums().x(-560);

  const q = createRef<Txt>();
  view.add(
    <Txt
      ref={q}
      text={'"what\'s your name?"'}
      x={-600}
      fontFamily={MONO}
      fontSize={44}
      fill={C.text}
      opacity={0}
    />,
  );
  yield* caption('So how do they work with text like "what\'s your name?"');
  yield* q().opacity(1, 0.4);
  yield* q().x(-300, 0.9, easeInOutCubic);
  yield* all(q().fill(C.bad, 0.2), net().stroke(C.bad, 0.2));
  yield* all(
    q().x(-330, 0.08).to(-270, 0.08).to(-320, 0.08).to(-300, 0.08),
    waitFor(0.6),
  );
  yield* all(q().fill(C.text, 0.3), net().stroke(C.bpe, 0.3), q().x(-600, 0.6));
  yield* waitFor(0.6);

  // text <-> numbers
  yield* all(net().opacity(0, 0.4), q().opacity(0, 0.4));

  const left = createRef<Txt>();
  const right = createRef<Txt>();
  const fwd = createRef<Line>();
  const back = createRef<Line>();
  view.add(
    <>
      <Txt
        ref={left}
        text="text"
        x={-520}
        fontFamily={SANS}
        fontWeight={700}
        fontSize={80}
        fill={C.text}
        opacity={0}
      />
      <Txt
        ref={right}
        text="numbers"
        x={520}
        fontFamily={SANS}
        fontWeight={700}
        fontSize={80}
        fill={C.good}
        opacity={0}
      />
      <Line
        ref={fwd}
        points={[
          [-360, -40],
          [340, -40],
        ]}
        stroke={C.char}
        lineWidth={6}
        endArrow
        end={0}
      />
      <Line
        ref={back}
        points={[
          [340, 40],
          [-360, 40],
        ]}
        stroke={C.byte}
        lineWidth={6}
        endArrow
        end={0}
      />
    </>,
  );
  yield* caption('We need a way to convert text into numbers, and numbers back to text.');
  yield* all(left().opacity(1, 0.5), right().opacity(1, 0.5));
  yield* fwd().end(1, 0.7);
  yield* back().end(1, 0.7);

  const def = createRef<Txt>();
  view.add(
    <Txt
      ref={def}
      text="Tokenisation"
      y={-200}
      fontFamily={SANS}
      fontWeight={800}
      fontSize={90}
      fill={C.bpe}
      opacity={0}
    />,
  );
  yield* def().opacity(1, 0.6);
  yield* caption(
    'Tokenisation is the process of converting text into numbers and numbers back to text.',
    3,
  );
});
