// How far each letter of the headline's last words drifts when they come
// apart, on the page (ComesApart.astro) and on its link preview (lib/og.ts).
// Fixed, not random, so it looks the same every time. Letters spread
// rightward a little as they drift, so none runs into its neighbour. In em,
// and degrees.
export function drift(i: number, count: number) {
  const spread = (i / (count - 1)) * 0.4;
  return {
    x: spread + (((i * 37) % 11) - 5) * 0.006,
    y: (((i * 53) % 13) - 7) * 0.035,
    turn: ((i * 71) % 17) - 8,
  };
}
