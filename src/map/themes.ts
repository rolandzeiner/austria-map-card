/**
 * The map's themes: a palette each.
 *
 * `default` mixes its colours out of the Home Assistant theme
 * (palette.ts). Every other theme is a look of its own that ignores the
 * dashboard's colours and its light or dark mode, and may add what the
 * default never draws: a sea round the country, a reference grid.
 *
 * A new theme is an id in THEME_IDS (types.ts), a palette here, an entry in
 * `paletteFor`, and its name in both languages (`editor.theme_<id>`).
 */
import type { ThemeId } from "../types.ts";
import { css, derivePalette, mix, type Palette, type Rgb, type Theme } from "./palette.ts";

const hex = (value: string): Rgb => [
  Number.parseInt(value.slice(1, 3), 16),
  Number.parseInt(value.slice(3, 5), 16),
  Number.parseInt(value.slice(5, 7), 16),
];

// ── Leonida ───────────────────────────────────────────────────────────────
// A tourist-board poster of an island: turquoise sea with a paler shelf
// along the coast, sea-green land that darkens into forest, white roads and
// white lettering with a dark edge, a sand-coloured shoreline, and a grid of
// square cells numbered along one edge and lettered along the other. Its
// motorway shields are the Autobahn sign.

/**
 * The look-up table: ground height in metres to colour, mixed in between.
 * Lowland sea-green darkens into forest up to the tree line, then pales
 * through alpine meadow to bare rock. The bands the data carries stop at
 * 2500 m, so that is where the table ends.
 */
export const LEONIDA_LUT: ReadonlyArray<readonly [metres: number, colour: Rgb]> = [
  [0, hex("#5a9c88")],
  [400, hex("#52987f")],
  [700, hex("#4b9377")],
  [1000, hex("#448d70")],
  [1300, hex("#3e866a")],
  [1600, hex("#3a7f64")],
  [1900, hex("#5a8d6b")],
  [2200, hex("#86a287")],
  [2500, hex("#b3c2b4")],
];

/** A height's colour from a table sorted by height, clamped at both ends. */
export function lookUp(
  table: ReadonlyArray<readonly [metres: number, colour: Rgb]>,
  metres: number,
): Rgb {
  const first = table[0] as readonly [number, Rgb];
  if (metres <= first[0]) return first[1];
  for (let index = 1; index < table.length; index += 1) {
    const [height, colour] = table[index] as readonly [number, Rgb];
    if (metres > height) continue;
    const [below, from] = table[index - 1] as readonly [number, Rgb];
    return mix(from, colour, (metres - below) / (height - below));
  }
  return (table[table.length - 1] as readonly [number, Rgb])[1];
}

const SEA = hex("#01abc8");
const SHELF = hex("#8fd6e2");
const LAGOON = hex("#6ec7d9");
const SAND = hex("#dccfa6");
const INK = hex("#0c3a3e");
const WHITE: Rgb = [255, 255, 255];
const CREAM = hex("#f7f0c2");
const PINK = hex("#ff5c93");

function leonidaPalette(font: string): Palette {
  const land = lookUp(LEONIDA_LUT, 0);
  return {
    dark: false,
    font,
    land: css(land),
    water: css(LAGOON),
    waterLabel: css(hex("#dcf6fa")),
    glacier: css(hex("#f4fafa")),
    // The coast is a beach; the borders inland are darker than the darkest
    // forest, so they hold on every height.
    outline: css(SAND),
    province: css(hex("#134843")),
    district: css(hex("#1c544b")),
    municipality: css(hex("#286052")),
    label: css(WHITE),
    labelMuted: css(CREAM),
    halo: css(INK, 0.86),
    accent: css(PINK),
    // A selected area is lifted, not tinted: pink over green turns to mud.
    accentFill: css(WHITE, 0.26),
    motorway: css(WHITE),
    motorwayCasing: css(hex("#2f675c")),
    road: css(hex("#e2eee8")),
    roadCasing: css(hex("#3b7566")),
    shield: css(hex("#1e54a0")),
    shieldText: css(WHITE),
    mainShield: css(WHITE),
    mainShieldText: css(hex("#1c1c1c")),
    band: (level) => css(lookUp(LEONIDA_LUT, level)),
    sea: {
      deep: css(SEA),
      shelf: [
        { reach: 26, colour: css(SHELF, 0.14) },
        { reach: 15, colour: css(SHELF, 0.2) },
        { reach: 7, colour: css(SHELF, 0.32) },
        { reach: 2.5, colour: css(SHELF, 0.5) },
      ],
    },
    motorwaySign: true,
    grid: {
      line: css(WHITE),
      lineAlpha: 0.3,
      ruler: css(hex("#03627a"), 0.82),
      text: css(WHITE),
    },
  };
}

// ── Schulatlas ────────────────────────────────────────────────────────────
// The physical map in an Austrian school atlas: green lowland, yellow
// foothills, brown mountains under white summits, blue rivers and red roads,
// printed on cream paper. A coloured ribbon follows the national border, and
// the grid is the atlas's index.

/**
 * Ground height to colour, as printed in an atlas's legend. The brown stays
 * light enough for dark lettering, and turns to snow at the last band.
 */
export const SCHULATLAS_LUT: ReadonlyArray<readonly [metres: number, colour: Rgb]> = [
  [0, hex("#86b975")],
  [400, hex("#b9d68a")],
  [700, hex("#f3eba6")],
  [1000, hex("#f0cf7c")],
  [1300, hex("#e2ab5c")],
  [1600, hex("#cd8a49")],
  [1900, hex("#be7c4c")],
  [2200, hex("#cfae98")],
  [2500, hex("#fbf8f2")],
];

const PAPER = hex("#f7f1df");
const ATLAS_INK = hex("#2a211b");
const RIBBON = hex("#d9797f");

function schulatlasPalette(font: string): Palette {
  return {
    dark: false,
    font,
    land: css(lookUp(SCHULATLAS_LUT, 0)),
    water: css(hex("#3f8fc4")),
    waterLabel: css(hex("#124a78")),
    glacier: css(hex("#d3ebf5")),
    outline: css(hex("#701522")),
    province: css(hex("#5e3a33")),
    district: css(hex("#74523f")),
    municipality: css(hex("#866349")),
    label: css(ATLAS_INK),
    labelMuted: css(hex("#4d3d30")),
    halo: css(hex("#fbf6e6"), 0.8),
    accent: css(hex("#5c1482")),
    // Lifted, not tinted: purple over green and brown turns to mud.
    accentFill: css(WHITE, 0.34),
    motorway: css(hex("#d2322d")),
    motorwayCasing: css(hex("#7d1a1c")),
    road: css(hex("#e0685a")),
    roadCasing: css(hex("#b5473b")),
    shield: css(hex("#1e54a0")),
    shieldText: css(WHITE),
    mainShield: css(WHITE),
    mainShieldText: css(ATLAS_INK),
    band: (level) => css(lookUp(SCHULATLAS_LUT, level)),
    hillshade: 0.6,
    // No sea: the page abroad, with the ribbon along the border.
    sea: {
      deep: css(PAPER),
      shelf: [
        { reach: 7, colour: css(RIBBON, 0.28) },
        { reach: 3, colour: css(RIBBON, 0.4) },
      ],
    },
    grid: {
      line: css(hex("#4a6a80")),
      lineAlpha: 0.28,
      ruler: css(hex("#e9dfc3"), 0.94),
      text: css(ATLAS_INK),
    },
  };
}

// ── Winter ────────────────────────────────────────────────────────────────
// The painted panorama on a ski map: dark firs in the lowland, snow from the
// foothills up, blue shadows on the slopes, roads in the red of a piste, and
// pale frosty haze all round. No grid: a panorama has none.

/** Ground height to colour: fir green turns blue-grey, then ever whiter snow. */
export const WINTER_LUT: ReadonlyArray<readonly [metres: number, colour: Rgb]> = [
  [0, hex("#7fae98")],
  [400, hex("#9bc3b4")],
  [700, hex("#a3c8d3")],
  [1000, hex("#a9cde2")],
  [1300, hex("#bbd9ea")],
  [1600, hex("#cfe4f1")],
  [1900, hex("#e2eff7")],
  [2200, hex("#f3f9fc")],
  [2500, hex("#ffffff")],
];

const WINTER_HAZE = hex("#e4ebf2");
const WINTER_SHADOW = hex("#2f5f98");
const WINTER_INK = hex("#13294a");

function winterPalette(font: string): Palette {
  return {
    dark: false,
    font,
    land: css(lookUp(WINTER_LUT, 0)),
    water: css(hex("#2672ad")),
    waterLabel: css(hex("#0c4a80")),
    glacier: css(hex("#a4dcf2")),
    outline: css(hex("#1d3557")),
    province: css(hex("#2c4a73")),
    district: css(hex("#42618a")),
    municipality: css(hex("#56749a")),
    label: css(WINTER_INK),
    labelMuted: css(hex("#33496b")),
    halo: css(hex("#f6fafd"), 0.82),
    accent: css(hex("#991059")),
    // A pale pink that lifts the firs and still shows on the snow.
    accentFill: css(hex("#ffdcea"), 0.5),
    motorway: css(hex("#d81f3a")),
    motorwayCasing: css(hex("#7c1024")),
    road: css(hex("#e8637a")),
    roadCasing: css(hex("#a83248")),
    shield: css(hex("#1e54a0")),
    shieldText: css(WHITE),
    mainShield: css(WHITE),
    mainShieldText: css(WINTER_INK),
    band: (level) => css(lookUp(WINTER_LUT, level)),
    hillshade: 0.75,
    shadow: WINTER_SHADOW,
    // No sea: frosty haze, with the shadow of the country on it.
    sea: {
      deep: css(WINTER_HAZE),
      shelf: [
        { reach: 14, colour: css(WINTER_SHADOW, 0.07) },
        { reach: 8, colour: css(WINTER_SHADOW, 0.1) },
        { reach: 3.5, colour: css(WINTER_SHADOW, 0.16) },
      ],
    },
  };
}

// ── Night ─────────────────────────────────────────────────────────────────
// The country from orbit on a clear night: the towns are its light, the
// motorways faint amber threads between them, the mountains just visible
// under the moon, and a thin blue glow of air round the edge.

/** Ground height to colour: nearly black, a little more moonlight higher up. */
export const NIGHT_LUT: ReadonlyArray<readonly [metres: number, colour: Rgb]> = [
  [0, hex("#0a101d")],
  [400, hex("#0c1424")],
  [700, hex("#0f192c")],
  [1000, hex("#131f36")],
  [1300, hex("#182641")],
  [1600, hex("#1e2e4c")],
  [1900, hex("#263858")],
  [2200, hex("#304466")],
  [2500, hex("#3d5277")],
];

const NIGHT_AIR = hex("#4d9be6");

function nightPalette(font: string): Palette {
  return {
    dark: true,
    font,
    land: css(lookUp(NIGHT_LUT, 0)),
    water: css(hex("#1d4672")),
    waterLabel: css(hex("#8dbbe8")),
    glacier: css(hex("#61779f")),
    outline: css(hex("#4f7db5")),
    province: css(hex("#4a6493")),
    district: css(hex("#3f5580")),
    municipality: css(hex("#34476a")),
    label: css(hex("#fbf1da")),
    labelMuted: css(hex("#b4c2da")),
    halo: css(hex("#05080f"), 0.8),
    accent: css(hex("#4fe0ff")),
    accentFill: css(hex("#4fe0ff"), 0.14),
    motorway: css(hex("#a86f2a")),
    motorwayCasing: css(hex("#3a2a1a")),
    road: css(hex("#7d5c33")),
    roadCasing: css(hex("#2a2320")),
    shield: css(hex("#1e54a0")),
    shieldText: css(WHITE),
    mainShield: css(hex("#d9dfea")),
    mainShieldText: css(hex("#10182a")),
    band: (level) => css(lookUp(NIGHT_LUT, level)),
    hillshade: 0.4,
    lights: { core: hex("#fff0cc"), glow: hex("#ffb648"), road: hex("#ff9130") },
    // No sea: the dark, with the glow of the air along the border.
    sea: {
      deep: css(hex("#04070d")),
      shelf: [
        { reach: 16, colour: css(NIGHT_AIR, 0.05) },
        { reach: 9, colour: css(NIGHT_AIR, 0.08) },
        { reach: 4, colour: css(NIGHT_AIR, 0.13) },
      ],
    },
  };
}

/** The palette a theme draws with. `theme` is what the card read from Home Assistant. */
export function paletteFor(id: ThemeId, theme: Theme): Palette {
  switch (id) {
    case "leonida":
      return leonidaPalette(theme.font);
    case "schulatlas":
      return schulatlasPalette(theme.font);
    case "winter":
      return winterPalette(theme.font);
    case "night":
      return nightPalette(theme.font);
    case "default":
      return derivePalette(theme);
  }
}
