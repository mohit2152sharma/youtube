# Tokenisation

Turns the blog post [Tokenisation](https://montepy.in/posts/tokenisation/)
into a video of about 3 minutes, with on-screen captions taken from the post.

| Scene       | Blog section                                             |
| ----------- | -------------------------------------------------------- |
| `intro`     | Why networks need numbers; definition of tokenisation    |
| `metric`    | Toy sentence, 28 bytes, compression ratio                |
| `character` | Approach 1: character-level (25 tokens, ~150k vocab)     |
| `byte`      | Approach 2: byte-level (28 tokens, vocab 256, N²)        |
| `word`      | Approach 3: word-level (5 tokens, UNKNOWN, unbounded)    |
| `bpe`       | Approach 4: BPE merges, rules, decoding, final 15 tokens |
| `summary`   | Comparison table and GPT-2 takeaway                      |

The BPE scene runs a real BPE trainer (`bpe.ts`) on the toy sentence, so the
merges, counts and token IDs are computed, not hard-coded. The toy sentence and
the per-approach colours live in `theme.ts`; the token `Tile` in
`components.tsx`.
