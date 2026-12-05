# Tokenisation — animated video

Canvas Commons project that turns the blog post
[Tokenisation](https://montepy.in/posts/tokenisation/) into a ~3 minute video
with on-screen captions taken from the post.

## Run

```bash
npm install
npm start          # opens the editor at http://localhost:9000
```

In the editor, pick an exporter under **Video Settings → Rendering**
(WebCodecs for an MP4, or Image sequence) and press **Render**. Output lands in
`output/`.

## Scenes (`src/scenes`)

| Scene       | Blog section                                            |
| ----------- | ------------------------------------------------------- |
| `intro`     | Why networks need numbers; definition of tokenisation   |
| `metric`    | Toy sentence, 28 bytes, compression ratio               |
| `character` | Approach 1: character-level (25 tokens, ~150k vocab)    |
| `byte`      | Approach 2: byte-level (28 tokens, vocab 256, N²)       |
| `word`      | Approach 3: word-level (5 tokens, UNKNOWN, unbounded)   |
| `bpe`       | Approach 4: BPE merges, rules, decoding, final 15 tokens |
| `summary`   | Comparison table and GPT-2 takeaway                     |

The BPE scene runs a real BPE trainer (`src/lib/bpe.ts`) on the toy sentence,
so the merges, counts and token IDs are computed, not hard-coded.
Colours and fonts live in `src/lib/theme.ts`.
