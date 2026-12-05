import {Rect, Txt} from '@canvas-commons/2d';
import {Reference} from '@canvas-commons/core';
import {C, MONO} from './theme';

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
