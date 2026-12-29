/**
 * The themes: the default is the palette mixed from Home Assistant's
 * colours, untouched; the others are looks of their own.
 */
import { describe, expect, it } from "vite-plus/test";

import {
  DARK_THEME,
  LIGHT_THEME,
  derivePalette,
  parseColour,
  type Rgb,
} from "../src/map/palette.ts";
import { sorted } from "../src/sorted.ts";
import {
  LEONIDA_LUT,
  NIGHT_LUT,
  SCHULATLAS_LUT,
  WINTER_LUT,
  lookUp,
  paletteFor,
} from "../src/map/themes.ts";
import { THEME_IDS } from "../src/types.ts";
import { storeWith } from "./chunks.ts";

const rgb = (colour: string): Rgb => parseColour(colour) as Rgb;

/** WCAG relative luminance, and the contrast ratio of two colours. */
function luminance(colour: Rgb): number {
  const [r, g, b] = colour.map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a: Rgb, b: Rgb): number => {
  const [low, high] = sorted([luminance(a), luminance(b)], (p, q) => p - q) as [number, number];
  return (high + 0.05) / (low + 0.05);
};

describe("the default theme", () => {
  it("is the palette mixed from Home Assistant's theme, with no sea and no grid", () => {
    for (const theme of [LIGHT_THEME, DARK_THEME]) {
      const palette = paletteFor("default", theme);
      // Everything but `band`, which is a function: compared by what it returns.
      expect(JSON.stringify(palette)).toBe(JSON.stringify(derivePalette(theme)));
      expect(palette.band(1000)).toBe(derivePalette(theme).band(1000));
      expect(palette.sea).toBeUndefined();
      expect(palette.grid).toBeUndefined();
    }
  });
});

describe("the look-up table", () => {
  const table = [
    [0, [0, 0, 0]],
    [100, [100, 200, 50]],
    [300, [200, 200, 150]],
  ] as const;

  it("returns a listed height's own colour and mixes between two", () => {
    expect(lookUp(table, 100)).toEqual([100, 200, 50]);
    expect(lookUp(table, 50)).toEqual([50, 100, 25]);
    expect(lookUp(table, 200)).toEqual([150, 200, 100]);
  });

  it("holds the first and last colour beyond its ends", () => {
    expect(lookUp(table, -20)).toEqual([0, 0, 0]);
    expect(lookUp(table, 4000)).toEqual([200, 200, 150]);
  });

  it.each([
    ["Leonida", LEONIDA_LUT],
    ["Schulatlas", SCHULATLAS_LUT],
    ["Winter", WINTER_LUT],
    ["Night", NIGHT_LUT],
  ] as const)(
    "lists %s's heights in rising order, up to the highest band in the data",
    (_, lut) => {
      const heights = lut.map(([metres]) => metres);
      expect(heights).toEqual(sorted(heights, (a, b) => a - b));
      const store = storeWith();
      const highest = Math.max(...store.overview!.terrain.levels, ...store.terrainDetail!.levels);
      expect(heights.at(-1)).toBe(highest);
    },
  );
});

describe("the Leonida theme", () => {
  const leonida = paletteFor("leonida", LIGHT_THEME);

  it("is offered as a theme", () => {
    expect(THEME_IDS).toContain("leonida");
  });

  it("brings its own colours whatever the dashboard's theme, and keeps its font", () => {
    const onDark = paletteFor("leonida", { ...DARK_THEME, font: "Inter, sans-serif" });
    expect(onDark.land).toBe(leonida.land);
    expect(onDark.sea).toEqual(leonida.sea);
    expect(onDark.accent).toBe(leonida.accent);
    expect(onDark.font).toBe("Inter, sans-serif");
  });

  it("floods the canvas with a sea and lays shallow water along the coast, widest band first", () => {
    const sea = leonida.sea!;
    expect(rgb(sea.deep)).toEqual([1, 171, 200]);
    const reaches = sea.shelf.map((band) => band.reach);
    expect(reaches).toEqual(sorted(reaches, (a, b) => b - a));
    expect(reaches.length).toBeGreaterThan(1);
  });

  it("shades a height the same whichever set of bands it comes from", () => {
    expect(leonida.band(1000)).toBe(leonida.band(1000));
    expect(leonida.band(400)).not.toBe(leonida.band(700));
    expect(rgb(leonida.band(0))).toEqual(rgb(leonida.land));
  });

  it("sets the land, the lakes and the coast off from the sea", () => {
    const deep = rgb(leonida.sea!.deep);
    expect(leonida.land).not.toBe(leonida.sea!.deep);
    expect(leonida.water).not.toBe(leonida.sea!.deep);
    expect(contrast(rgb(leonida.outline), deep)).toBeGreaterThan(1.5);
  });

  it("draws the inland borders darker than every height, heavier ones darker still", () => {
    const darkest = Math.min(...LEONIDA_LUT.map(([, colour]) => luminance(colour)));
    const borders = [leonida.province, leonida.district, leonida.municipality].map((colour) =>
      luminance(rgb(colour)),
    );
    expect(borders).toEqual(sorted(borders, (a, b) => a - b));
    expect(borders.at(-1)).toBeLessThan(darkest);
  });

  it("keeps names readable on their dark edge", () => {
    const edge = parseColour(leonida.halo) as Rgb;
    for (const name of [leonida.label, leonida.labelMuted, leonida.waterLabel]) {
      expect(contrast(rgb(name), edge), name).toBeGreaterThan(4.5);
    }
    expect(contrast(rgb(leonida.grid!.text), rgb(leonida.grid!.ruler))).toBeGreaterThan(4.5);
  });

  it("gives every colour the tilted map reads as a solid one it can parse", () => {
    for (const colour of [
      leonida.water,
      leonida.outline,
      leonida.province,
      leonida.district,
      leonida.municipality,
      leonida.motorway,
      leonida.motorwayCasing,
      leonida.road,
      leonida.roadCasing,
      leonida.accent,
      leonida.grid!.line,
      leonida.sea!.deep,
    ]) {
      expect(parseColour(colour), colour).not.toBeNull();
    }
  });
});

describe.each([
  ["schulatlas", SCHULATLAS_LUT],
  ["winter", WINTER_LUT],
] as const)("the %s theme", (id, lut) => {
  const atlas = paletteFor(id, LIGHT_THEME);
  const heights = lut.map(([, colour]) => colour);

  it("brings its own colours whatever the dashboard's theme, and keeps its font", () => {
    const onDark = paletteFor(id, { ...DARK_THEME, font: "Inter, sans-serif" });
    expect(JSON.stringify({ ...onDark, font: atlas.font })).toBe(JSON.stringify(atlas));
    expect(onDark.font).toBe("Inter, sans-serif");
  });

  it("starts at the land's own green and ends in snow, the palest height", () => {
    expect(rgb(atlas.band(0))).toEqual(rgb(atlas.land));
    expect(Math.max(...heights.map(luminance))).toBe(luminance(heights.at(-1)!));
  });

  it("draws the inland borders darker than every height, heavier ones darker still", () => {
    const borders = [atlas.province, atlas.district, atlas.municipality].map((colour) =>
      luminance(rgb(colour)),
    );
    expect(borders).toEqual(sorted(borders, (a, b) => a - b));
    expect(borders.at(-1)).toBeLessThan(Math.min(...heights.map(luminance)));
  });

  it("keeps names readable on every height and on the paper, even without their edge", () => {
    for (const ground of [...heights, rgb(atlas.sea!.deep)]) {
      expect(contrast(rgb(atlas.label), ground)).toBeGreaterThan(4.5);
      // The selection, the pin and the coast are marks, not text: 3:1.
      expect(contrast(rgb(atlas.accent), ground)).toBeGreaterThan(3);
      expect(contrast(rgb(atlas.outline), ground)).toBeGreaterThan(3);
    }
    const edge = parseColour(atlas.halo) as Rgb;
    for (const name of [atlas.labelMuted, atlas.waterLabel]) {
      expect(contrast(rgb(name), edge), name).toBeGreaterThan(4.5);
    }
  });

  it("gives every colour the tilted map reads as a solid one it can parse", () => {
    for (const colour of [
      atlas.water,
      atlas.outline,
      atlas.province,
      atlas.district,
      atlas.municipality,
      atlas.motorway,
      atlas.motorwayCasing,
      atlas.road,
      atlas.roadCasing,
      atlas.accent,
      ...(atlas.grid === undefined ? [] : [atlas.grid.line]),
      atlas.sea!.deep,
    ]) {
      expect(parseColour(colour), colour).not.toBeNull();
    }
  });
});

describe("the grids of the light themes", () => {
  it("names the squares of Schulatlas readably, and leaves Winter without one", () => {
    const grid = paletteFor("schulatlas", LIGHT_THEME).grid!;
    expect(contrast(rgb(grid.text), rgb(grid.ruler))).toBeGreaterThan(4.5);
    expect(paletteFor("winter", LIGHT_THEME).grid).toBeUndefined();
  });
});

describe("the Night theme", () => {
  const night = paletteFor("night", LIGHT_THEME);
  const heights = NIGHT_LUT.map(([, colour]) => colour);

  it("brings its own colours whatever the dashboard's theme, and keeps its font", () => {
    const onDark = paletteFor("night", { ...DARK_THEME, font: "Inter, sans-serif" });
    expect(JSON.stringify({ ...onDark, font: night.font })).toBe(JSON.stringify(night));
    expect(onDark.font).toBe("Inter, sans-serif");
  });

  it("gets lighter with every height, and stays far darker than the lights", () => {
    const light = heights.map(luminance);
    expect(light).toEqual(sorted(light, (a, b) => a - b));
    for (const ground of heights) expect(contrast(night.lights!.glow, ground)).toBeGreaterThan(3);
  });

  it("keeps names readable on every height and on the glow's dark edge", () => {
    for (const ground of [...heights, rgb(night.sea!.deep)]) {
      expect(contrast(rgb(night.label), ground)).toBeGreaterThan(4.5);
      expect(contrast(rgb(night.accent), ground)).toBeGreaterThan(3);
    }
    const edge = parseColour(night.halo) as Rgb;
    for (const name of [night.labelMuted, night.waterLabel])
      expect(contrast(rgb(name), edge), name).toBeGreaterThan(4.5);
  });

  it("is the only theme that lights the towns", () => {
    const lit = THEME_IDS.filter((id) => paletteFor(id, LIGHT_THEME).lights !== undefined);
    expect(lit).toEqual(["night"]);
  });
});
