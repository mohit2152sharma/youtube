import {C as base} from '../../shared/theme';

export {MONO, SANS} from '../../shared/theme';

/** Shared palette plus one colour per tokenisation approach. */
export const C = {
  ...base,
  char: '#4fc3f7',
  byte: '#ffb74d',
  word: '#81c784',
  bpe: '#ce93d8',
};

export const SENTENCE = 'low lower lowest slower 🐢';
export const BYTES = [...new TextEncoder().encode(SENTENCE)];
export const CHARS = [...SENTENCE];
