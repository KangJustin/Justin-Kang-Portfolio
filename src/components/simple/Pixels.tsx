// Draws a picture typed out as rows of letters: one letter is one pixel,
// '.' is empty, and colors says what each letter is. Neighbouring pixels of
// one color become a single rect.
export function Pixels({ map, colors, x = 0, y = 0 }: { map: string[]; colors: Record<string, string>; x?: number; y?: number }) {
  return map.flatMap((row, r) =>
    [...row.matchAll(/([^.])\1*/g)].map((m) => (
      <rect key={`${r}-${m.index}`} x={x + m.index} y={y + r} width={m[0].length} height={1} style={{ fill: colors[m[1]] }} />
    )),
  )
}
