/** The lights of the towns: where they are, how they are painted, and when they are on. */
import { describe, expect, it } from "vite-plus/test";

import type { TownLights } from "../src/layers/store.ts";
import { homeCamera } from "../src/map/camera.ts";
import { LightTiles, TILE, lightPixels, resolutionFor } from "../src/map/lights.ts";
import { LIGHT_THEME } from "../src/map/palette.ts";
import { MAP_HEIGHT, MAP_WIDTH, project } from "../src/map/projection.ts";
import { MapRenderer, type RenderState } from "../src/map/renderer.ts";
import { paletteFor } from "../src/map/themes.ts";
import type { LayerId, ThemeId } from "../src/types.ts";
import { storeWith } from "./chunks.ts";
import { fakeCanvas, fakeContext, fakePath } from "./fake-canvas.ts";

const store = storeWith();
const grid = store.lights!;
const lamps = paletteFor("night", LIGHT_THEME).lights!;
const size = { width: 760, height: 403 };

/** The share of lit cells within `reach` map units of a place. */
const litAround = (latitude: number, longitude: number, reach: number): number => {
  const [x, y] = project(latitude, longitude).map((at) => Math.floor(at * grid.perUnit)) as [
    number,
    number,
  ];
  const cells = Math.round(reach * grid.perUnit);
  let lit = 0;
  for (let row = y - cells; row <= y + cells; row += 1)
    for (let column = x - cells; column <= x + cells; column += 1)
      if (grid.levels[row * grid.columns + column]! > 0) lit += 1;
  return lit / (2 * cells + 1) ** 2;
};

describe("the lit ground", () => {
  it("covers the map at four cells to a unit, a small part of it lit", () => {
    expect([grid.columns, grid.rows]).toEqual([MAP_WIDTH * 4, MAP_HEIGHT * 4]);
    const lit = grid.levels.reduce((count, level) => count + (level > 0 ? 1 : 0), 0);
    expect(lit / grid.levels.length).toBeGreaterThan(0.01);
    expect(lit / grid.levels.length).toBeLessThan(0.05);
  });

  it("is dense in the cities and dark where nobody lives", () => {
    expect(litAround(48.2, 16.36, 3)).toBeGreaterThan(0.8);
    expect(litAround(47.07, 15.44, 2)).toBeGreaterThan(0.7);
    // The Großglockner, the Neusiedler See and the Zentralfriedhof.
    expect(litAround(47.074, 12.694, 3)).toBe(0);
    expect(litAround(47.82, 16.76, 3)).toBe(0);
    expect(litAround(48.15, 16.44, 0.5)).toBe(0);
  });
});

describe("a tile of lights", () => {
  // Two villages of 3 × 3 cells, one of them across the edge of a tile.
  const columns = 160;
  const levels = new Uint8Array(columns * 80);
  for (const [x, y] of [
    [20, 20],
    [64, 40],
  ] as const)
    for (let row = -1; row <= 1; row += 1)
      for (let column = -1; column <= 1; column += 1) levels[(y + row) * columns + x + column] = 4;
  const small: TownLights = { perUnit: 4, columns, rows: 80, town: 6, levels };

  it("reaches no further than two cells past the lit ones, at every resolution", () => {
    for (const resolution of [1, 2, 4, 8, 16, 32]) {
      const pixels = lightPixels(small, lamps, resolution, 0, 0)!;
      const side = resolution / 4;
      let astray = 0;
      let bright = 0;
      for (let y = 0; y < TILE; y += 1) {
        for (let x = 0; x < TILE; x += 1) {
          if (pixels[(y * TILE + x) * 4 + 3] === 0) continue;
          bright += 1;
          // Far off a pixel is lit only by a cell under it; close up the
          // bend and the soft edge reach a little further.
          const reach = resolution < 8 ? 0 : 2;
          const cells: number[] = [];
          for (let row = Math.floor(y / side) - reach; row < (y + 1) / side + reach; row += 1)
            for (
              let column = Math.floor(x / side) - reach;
              column < (x + 1) / side + reach;
              column += 1
            )
              cells.push(levels[row * columns + column] ?? 0);
          if (cells.every((level) => level === 0)) astray += 1;
        }
      }
      expect(bright, `${resolution}`).toBeGreaterThan(0);
      expect(astray, `${resolution}`).toBe(0);
    }
  });

  it("meets the next tile without a seam", () => {
    // The village at column 64 lies on the edge of the first two tiles at 32.
    const [one, two] = [0, 1].map((x) => lightPixels(small, lamps, 32, x, 0)!) as [
      Uint8ClampedArray,
      Uint8ClampedArray,
    ];
    const alpha = (pixels: Uint8ClampedArray, x: number): number => {
      let sum = 0;
      for (let y = 300; y < 350; y += 1) sum += pixels[(y * TILE + x) * 4 + 3]!;
      return sum;
    };
    const [before, after] = [alpha(one, TILE - 1), alpha(two, 0)];
    expect(before).toBeGreaterThan(0);
    expect(Math.abs(before - after) / before).toBeLessThan(0.35);
  });

  it("is the same each time, and nothing at all without a light", () => {
    expect(lightPixels(small, lamps, 16, 0, 0)).toEqual(lightPixels(small, lamps, 16, 0, 0));
    expect(lightPixels(small, lamps, 32, 2, 1)).toBeNull();
  });

  it("is painted at the power of two nearest to the zoom", () => {
    expect([0.4, 1.5, 3.1, 7, 20, 90].map(resolutionFor)).toEqual([1, 2, 4, 8, 16, 32]);
  });

  it("is painted once and kept", () => {
    // A long strip with one village at its left end: 50 tiles, 49 of them dark.
    const strip = new Uint8Array(1600 * 80);
    strip.fill(4, 20 * 1600 + 20, 20 * 1600 + 24);
    let painted = 0;
    const tiles = new LightTiles({ ...small, columns: 1600, levels: strip }, lamps, () => {
      painted += 1;
      return fakeCanvas(fakeContext());
    });
    const { ctx } = fakeContext();
    const village: [number, number, number, number] = [4, 4, 7, 7];
    tiles.draw(ctx, village, 32);
    const first = painted;
    expect(first).toBeGreaterThan(0);
    tiles.draw(ctx, village, 32);
    expect(painted).toBe(first);
    // Tiles without a light take no room.
    tiles.draw(ctx, [40, 0, 400, 20], 32);
    tiles.draw(ctx, village, 32);
    expect(painted).toBe(first);
  });

  // A village in every tile of a strip, 50 of them at resolution 32.
  const everywhere = (): { tiles: LightTiles; painted: () => number } => {
    const strip = new Uint8Array(3200 * 64);
    for (let x = 32; x < 3200; x += 64) strip.fill(4, 32 * 3200 + x, 32 * 3200 + x + 3);
    let canvases = 0;
    const villages = { ...small, columns: 3200, rows: 64, levels: strip };
    const tiles = new LightTiles(villages, lamps, () => {
      canvases += 1;
      return fakeCanvas(fakeContext());
    });
    return { tiles, painted: () => canvases / 2 };
  };

  it("is kept while a frame needs it, however many the frame needs", () => {
    const { tiles, painted } = everywhere();
    const { ctx } = fakeContext();
    tiles.draw(ctx, [0, 0, 800, 16], 32);
    expect(painted()).toBe(50);
    tiles.draw(ctx, [0, 0, 800, 16], 32);
    expect(painted()).toBe(50);
    // Out of view, the ones beyond the limit go.
    tiles.draw(ctx, [790, 4, 791, 5], 32);
    tiles.draw(ctx, [0, 0, 800, 16], 32);
    expect(painted()).toBe(60);
  });

  it("is painted a few to a frame, with the last whole picture standing in", () => {
    const { tiles, painted } = everywhere();
    const box: [number, number, number, number] = [0, 0, 100, 16];
    const widths = (budget?: number): { whole: boolean; across: Set<unknown> } => {
      const fake = fakeContext();
      const whole = tiles.draw(fake.ctx, box, zoom, budget);
      return { whole, across: new Set(fake.named("drawImage").map((call) => call.args[3])) };
    };
    let zoom = 16;
    expect(widths().whole).toBe(true);
    const coarse = painted();
    zoom = 32;
    // No time at all still paints one tile, and shows the coarse ones: 640 px at 16.
    expect(widths(0)).toEqual({ whole: false, across: new Set([40]) });
    expect(painted()).toBe(coarse + 1);
    let frames = 1;
    while (!widths(0).whole) frames += 1;
    expect(frames).toBeGreaterThan(3);
    expect(widths(0)).toEqual({ whole: true, across: new Set([20]) });
  });
});

describe("the lights on the map", () => {
  const drawn = (theme: ThemeId, layers: LayerId[], extra: Partial<RenderState> = {}): number => {
    const fake = fakeContext();
    const picture = fakeCanvas(fakeContext());
    const renderer = new MapRenderer(fakeCanvas(fake), store, fakePath, () => picture);
    renderer.resize(size.width, size.height, 1);
    renderer.setPalette(paletteFor(theme, LIGHT_THEME));
    renderer.draw({
      camera: homeCamera(size),
      layers: new Set(layers),
      showLabels: false,
      selection: null,
      here: null,
      ...extra,
    });
    return fake.named("drawImage").length;
  };

  it("come on with the towns layer, and only on a theme that has them", () => {
    expect(drawn("night", ["cities"])).toBeGreaterThan(0);
    expect(drawn("night", ["rivers"])).toBe(0);
    expect(drawn("winter", ["cities"])).toBe(0);
  });

  it("ask for another frame while they are being painted, and are let go when not needed", () => {
    const picture = fakeCanvas(fakeContext());
    const renderer = new MapRenderer(fakeCanvas(fakeContext()), store, fakePath, () => picture);
    renderer.resize(size.width, size.height, 1);
    renderer.setPalette(paletteFor("night", LIGHT_THEME));
    const frame = (layers: LayerId[]): boolean => {
      renderer.draw({
        camera: homeCamera(size),
        layers: new Set(layers),
        showLabels: false,
        selection: null,
        here: null,
        lightBudget: 0,
      });
      return renderer.unfinished;
    };
    expect(frame(["cities"])).toBe(true);
    let frames = 1;
    while (frame(["cities"])) frames += 1;
    expect(frames).toBeLessThan(20);
    expect(frame(["cities"])).toBe(false);
    // Off and on again: painted anew.
    expect(frame(["rivers"])).toBe(false);
    expect(frame(["cities"])).toBe(true);
  });

  it("go into the picture for the tilted map when the card says so", () => {
    expect(drawn("night", [], { fillsOnly: true, lights: true })).toBeGreaterThan(0);
    expect(drawn("night", [], { fillsOnly: true, lights: false })).toBe(0);
  });
});
