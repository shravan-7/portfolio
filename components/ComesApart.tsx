// The last words of the home page's headline, one span per letter, so
// pointing at them takes them apart a little. Each letter's drift is fixed,
// not random, so the server and the browser agree. The letters stay real
// text, so the heading reads and copies as the words it is.
export function ComesApart({ text }: { text: string }) {
  return (
    <span className="apart">
      {[...text].map((ch, i) => {
        const dx = ((i * 37) % 11) - 5;
        const dy = ((i * 53) % 13) - 7;
        const r = ((i * 71) % 17) - 8;
        return (
          <span
            key={i}
            style={{ "--dx": `${dx * 0.04}em`, "--dy": `${dy * 0.035}em`, "--r": `${r * 1.4}deg` } as React.CSSProperties}
          >
            {ch === " " ? " " : ch}
          </span>
        );
      })}
    </span>
  );
}
