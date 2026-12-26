/** Small seeded generator, so the server and every visitor get the same picture. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Picks which cells of a grid failed before and after.
 * `fresh` cells passed before and fail after (the regressions).
 */
export function pickFailures(total: number, before: number, after: number, fresh: number, seed = 7) {
  const next = rng(seed);
  const order = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const old = order.slice(0, before);
  return { before: old, after: [...old.slice(0, after - fresh), ...order.slice(before, before + fresh)] };
}

/** One SVG path that draws a round dot at each cell (10-unit grid, round line caps). */
export function dotPath(cells: number[], cols: number) {
  return cells.map((c) => `M${(c % cols) * 10 + 5} ${Math.floor(c / cols) * 10 + 5}h0`).join("");
}
