// The tab's icon: a serif "S" in a rounded tile, drawn as the theme's print
// with its paper cut out, so it stands out on a tab bar of the same theme.
// It is written into the page rather than served as a file, so a change of
// theme never waits on, or repeats, a download.

type Theme = "light" | "dark";

const S =
  "M287 -10Q237 -10 186.0 -2.5Q135 5 83 20L121 86Q167 73 217.5 66.0Q268 59 320 59Q350 59 381.0 61.5Q412 64 444 69L406 57Q424 66 439.0 81.0Q454 96 464.0 114.0Q474 132 474 151Q474 183 446.5 207.5Q419 232 376.0 253.0Q333 274 285.0 295.5Q237 317 194.0 344.0Q151 371 123.5 407.5Q96 444 96 494Q96 547 129.0 586.0Q162 625 222.0 646.0Q282 667 364 667Q409 667 454.0 661.0Q499 655 542 643L516 575Q470 586 423.0 592.0Q376 598 328 598Q296 598 265.5 595.0Q235 592 205 587L247 599Q221 584 205.0 561.0Q189 538 189 511Q189 476 216.0 450.0Q243 424 286.0 402.5Q329 381 377.5 359.5Q426 338 469.0 312.0Q512 286 539.5 251.0Q567 216 567 168Q567 114 532.0 74.0Q497 34 433.5 12.0Q370 -10 287 -10ZM178 19 83 20 87 216H125ZM498 454 447 644 542 643 536 454Z";

// Tile, then the S.
const COLOURS: Record<Theme, [string, string]> = {
  light: ["#141413", "#faf9f5"],
  dark: ["#ededed", "#0e0e0e"],
};

const svg = ([tile, mark]: [string, string]) =>
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='5' fill='${tile}'/><path transform='translate(6.4 25.705) scale(0.029542 -0.029542)' fill='${mark}' d='${S}'/></svg>`;

export const TAB_ICONS: Record<Theme, string> = {
  light: `data:image/svg+xml,${svg(COLOURS.light).replace(/[#<>]/g, encodeURIComponent)}`,
  dark: `data:image/svg+xml,${svg(COLOURS.dark).replace(/[#<>]/g, encodeURIComponent)}`,
};
