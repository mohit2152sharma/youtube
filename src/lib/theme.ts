export const C = {
  bg: '#0f1117',
  panel: '#1a1d27',
  tile: '#232736',
  text: '#e8e9ee',
  muted: '#8b93a7',
  char: '#4fc3f7',
  byte: '#ffb74d',
  word: '#81c784',
  bpe: '#ce93d8',
  bad: '#ef5350',
  good: '#66bb6a',
};

export const MONO = 'JetBrains Mono, Menlo, Consolas, monospace';
export const SANS = 'Inter, Helvetica, Arial, sans-serif';

export const SENTENCE = 'low lower lowest slower 🐢';
export const BYTES = [...new TextEncoder().encode(SENTENCE)];
export const CHARS = [...SENTENCE];
