// The tab's icon: "SK" in the name's serif (Piazzolla at weight 650 and its
// display optical size, set a little tight) in a rounded tile, drawn as the
// theme's print with its paper cut out, so it stands out on a tab bar of the
// same theme.
// It is written into the page rather than served as a file, so a change of
// theme never waits on, or repeats, a download.

type Theme = "light" | "dark";

const SK =
  "M274 -11Q222 -11 168 -3Q113 5 60 21L118 110Q164 96 214 89Q264 82 315 82Q345 82 376 84Q406 87 437 92L387 77Q398 82 410 94Q422 106 430 121Q439 136 439 152Q439 180 412 201Q385 222 344 242Q302 261 254 282Q207 303 166 330Q124 357 97 394Q70 430 70 481Q70 537 105 578Q140 619 204 641Q268 663 355 663Q403 663 451 656Q499 650 545 637L506 543Q459 557 409 564Q359 571 307 571Q278 571 250 568Q221 566 192 562L250 577Q227 563 214 544Q201 525 201 505Q201 476 228 453Q254 430 296 410Q338 391 385 370Q432 349 474 323Q516 297 542 262Q569 226 569 177Q569 119 532 77Q495 35 428 12Q362 -11 274 -11ZM189 20 60 21 64 222H120ZM483 441 417 639 545 637 540 441ZM608 0V44Q633 54 656 60Q680 67 704 71L714 579L608 604V653H938V609Q917 600 893 594Q869 587 843 581V70L938 49V0ZM1003 0V43Q1048 64 1093 76Q1139 89 1186 94L1322 49V0ZM1153 559 1018 603V653H1303V610Q1267 590 1229 578Q1191 565 1153 559ZM975 312 979 402 1265 51V10H1113L864 326L1143 643H1241V607Z";

// Tile, then the letters.
const COLOURS: Record<Theme, [string, string]> = {
  light: ["#141413", "#faf9f5"],
  dark: ["#ededed", "#0e0e0e"],
};

const svg = ([tile, mark]: [string, string]) =>
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='${tile}'/><path transform='translate(4.255 21.542) scale(0.017000 -0.017000)' fill='${mark}' d='${SK}'/></svg>`;

export const TAB_ICONS: Record<Theme, string> = {
  light: `data:image/svg+xml,${svg(COLOURS.light).replace(/[#<>]/g, encodeURIComponent)}`,
  dark: `data:image/svg+xml,${svg(COLOURS.dark).replace(/[#<>]/g, encodeURIComponent)}`,
};
