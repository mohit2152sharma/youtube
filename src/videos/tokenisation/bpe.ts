export type Pair = [number, number];
export type Merge = {pair: Pair; id: number; count: number};

/** Count adjacent pairs; Map preserves first-seen order for tie-breaking. */
export function pairCounts(words: number[][]) {
  const counts = new Map<string, {pair: Pair; count: number}>();
  for (const w of words) {
    for (let i = 0; i < w.length - 1; i++) {
      const key = `${w[i]},${w[i + 1]}`;
      const e = counts.get(key);
      if (e) e.count++;
      else counts.set(key, {pair: [w[i], w[i + 1]], count: 1});
    }
  }
  return counts;
}

/** Most frequent pair; ties go to the pair seen first. */
export function bestPair(words: number[][]) {
  let best: {pair: Pair; count: number} | null = null;
  for (const e of pairCounts(words).values()) {
    if (!best || e.count > best.count) best = e;
  }
  return best;
}

/** Left-to-right, non-overlapping positions of `pair` in `word`. */
export function occurrences(word: number[], [a, b]: Pair) {
  const out: number[] = [];
  for (let i = 0; i < word.length - 1; i++) {
    if (word[i] === a && word[i + 1] === b) {
      out.push(i);
      i++;
    }
  }
  return out;
}

export function applyMerge(word: number[], pair: Pair, id: number) {
  const out = [...word];
  for (const i of occurrences(word, pair).reverse()) out.splice(i, 2, id);
  return out;
}

/** Train BPE: merge until no pair appears more than once. */
export function train(words: number[][], maxMerges = Infinity) {
  const merges: Merge[] = [];
  let cur = words.map(w => [...w]);
  while (merges.length < maxMerges) {
    const best = bestPair(cur);
    if (!best || best.count < 2) break;
    const id = 256 + merges.length;
    merges.push({pair: best.pair, id, count: best.count});
    cur = cur.map(w => applyMerge(w, best.pair, id));
  }
  return {merges, words: cur};
}

/** Human-readable label for a token ID. */
export function labeller(merges: Merge[]) {
  const names = new Map<number, string>();
  for (let b = 0; b < 256; b++) {
    names.set(
      b,
      b >= 32 && b < 127
        ? String.fromCharCode(b)
        : b.toString(16).toUpperCase().padStart(2, '0'),
    );
  }
  for (const m of merges) {
    names.set(m.id, names.get(m.pair[0])! + names.get(m.pair[1])!);
  }
  return (id: number) => names.get(id)!;
}
