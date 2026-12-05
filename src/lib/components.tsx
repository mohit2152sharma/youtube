import {Layout, Rect, Txt, View2D} from '@canvas-commons/2d';
import {
  Reference,
  ThreadGenerator,
  all,
  createRef,
  easeOutBack,
  waitFor,
} from '@canvas-commons/core';
import {C, MONO, SANS} from './theme';

export const show = (s: string) => s.replace(/ /g, '␣');

/** A token tile: glyph on top, token ID underneath. */
export function Tile({
  label,
  id,
  color = C.char,
  size = 34,
  refs,
}: {
  label: string;
  id: number | string;
  color?: string;
  size?: number;
  refs?: Reference<Rect>;
}) {
  return (
    <Rect
      ref={refs}
      layout
      direction="column"
      alignItems="center"
      gap={4}
      padding={[8, 12]}
      radius={10}
      fill={C.tile}
      stroke={color}
      lineWidth={3}
    >
      <Txt text={show(label)} fontFamily={MONO} fontSize={size} fill={C.text} />
      <Txt
        text={String(id)}
        fontFamily={MONO}
        fontSize={size * 0.55}
        fill={color}
      />
    </Rect>
  );
}

/** Full-screen background plus a caption bar, returns caption controller. */
export function setup(view: View2D) {
  view.add(<Rect width={1920} height={1080} fill={C.bg} />);
  const cap = createRef<Txt>();
  view.add(
    <Layout y={440} width={1700} layout justifyContent="center">
      <Txt
        ref={cap}
        text=""
        fontFamily={SANS}
        fontSize={34}
        fill={C.muted}
        textAlign="center"
        textWrap
        width={1700}
      />
    </Layout>,
  );
  return function* caption(text: string, hold = 0): ThreadGenerator {
    if (cap().text() !== '') yield* cap().opacity(0, 0.25);
    cap().text(text);
    yield* cap().opacity(1, 0.35);
    if (hold) yield* waitFor(hold);
  };
}

export function* heading(
  view: View2D,
  text: string,
  color: string,
): ThreadGenerator {
  const ref = createRef<Txt>();
  view.add(
    <Txt
      ref={ref}
      text={text}
      y={-430}
      fontFamily={SANS}
      fontWeight={700}
      fontSize={64}
      fill={color}
      opacity={0}
      scale={0.9}
    />,
  );
  yield* all(ref().opacity(1, 0.5), ref().scale(1, 0.5, easeOutBack));
}

/** A labelled stat badge like "Tokens 25". */
export function Stat({
  label,
  value,
  color,
  refs,
}: {
  label: string;
  value: string;
  color: string;
  refs?: Reference<Rect>;
}) {
  return (
    <Rect
      ref={refs}
      layout
      direction="column"
      alignItems="center"
      padding={[16, 28]}
      radius={14}
      fill={C.panel}
      stroke={color}
      lineWidth={2}
      gap={6}
    >
      <Txt text={label} fontFamily={SANS} fontSize={26} fill={C.muted} />
      <Txt
        text={value}
        fontFamily={MONO}
        fontWeight={700}
        fontSize={48}
        fill={color}
      />
    </Rect>
  );
}

/** Bullet list item: coloured mark + text. */
export function Bullet({
  text,
  color,
  refs,
}: {
  text: string;
  color: string;
  refs?: Reference<Layout>;
}) {
  return (
    <Layout ref={refs} layout direction="row" gap={20} alignItems="center" opacity={0}>
      <Rect size={18} radius={4} fill={color} />
      <Txt text={text} fontFamily={SANS} fontSize={38} fill={C.text} />
    </Layout>
  );
}

/** Pop a node in from zero scale. */
export function* pop(node: Layout, t = 0.35): ThreadGenerator {
  node.scale(0);
  node.opacity(1);
  yield* node.scale(1, t, easeOutBack);
}
