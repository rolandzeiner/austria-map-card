/**
 * Which lines the tilted map draws, and how they are cut to follow the ground.
 */
import { describe, expect, it } from "vite-plus/test";

import type { Lines } from "../src/data/format.ts";
import { LIGHT_THEME, derivePalette, parseColour } from "../src/map/palette.ts";
import {
  fansOf,
  reliefFills,
  gridSegments,
  reliefLines,
  segmentsOf,
} from "../src/map/relief-lines.ts";
import { paletteFor } from "../src/map/themes.ts";
import type { LayerId } from "../src/types.ts";
import { storeWith } from "./chunks.ts";

const palette = derivePalette(LIGHT_THEME);
const store = storeWith();
const keys = (
  layers: LayerId[],
  scale: number,
  selection = null as Parameters<typeof reliefLines>[3],
): string[] => reliefLines(store, new Set(layers), scale, selection, palette).map((set) => set.key);

describe("segments", () => {
  it("cuts long steps so a line follows the ground between cells", () => {
    const line: Lines = {
      xy: Float32Array.from([0, 0, 2, 0]),
      start: Uint32Array.from([0, 2]),
      count: 1,
      closed: false,
    };
    const segments = segmentsOf(line, () => true);
    expect(segments.length / 4).toBe(4);
    expect(Array.from(segments.slice(0, 4))).toEqual([0, 0, 0.5, 0]);
    expect(Array.from(segments.slice(-4))).toEqual([1.5, 0, 2, 0]);
  });

  it("cuts every piece to lie inside one triangle of the relief, so none cuts through a ridge", () => {
    // The mesh's triangle under a point: its cell, and which side of the cell's diagonal.
    const triangle = (x: number, y: number, stride: number): string => {
      const fx = (x - 0.5) / stride;
      const fy = (y - 0.5) / stride;
      const cx = Math.floor(fx);
      const cy = Math.floor(fy);
      return `${cx},${cy},${fx - cx + (fy - cy) <= 1 ? "a" : "b"}`;
    };
    const line: Lines = {
      xy: Float32Array.from([10.1, 20.3, 13.7, 18.2, 12.2, 23.9, 9.4, 21.05]),
      start: Uint32Array.from([0, 4]),
      count: 1,
      closed: false,
    };
    const segments = segmentsOf(line, () => true);
    expect(segments.length / 4).toBeGreaterThan(10);
    for (let at = 0; at < segments.length; at += 4) {
      const [x1, y1, x2, y2] = segments.slice(at, at + 4) as unknown as [
        number,
        number,
        number,
        number,
      ];
      const point = (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
      // The coarse mesh of the whole-country view too.
      for (const stride of [1, 2])
        expect(triangle(...point(0.25), stride)).toBe(triangle(...point(0.75), stride));
    }
  });

  it("closes rings and leaves out lines not asked for", () => {
    const ring: Lines = {
      xy: Float32Array.from([0, 0, 0.3, 0, 0.3, 0.3, 9, 9, 9.2, 9]),
      start: Uint32Array.from([0, 3, 5]),
      count: 2,
      closed: true,
    };
    const segments = segmentsOf(ring, (line) => line === 0);
    // Three sides, the last one back to the start.
    expect(segments.length / 4).toBe(3);
    expect(Array.from(segments.slice(-2))).toEqual([0, 0]);
  });
});

describe("the lines of the tilted map", () => {
  it("draws what the flat map strokes, rivers first and the national border last", () => {
    const drawn = keys(["terrain", "rivers", "provinces"], 0.8);
    expect(drawn[0]).toBe("rivers:overview:5");
    expect(drawn.slice(-2)).toEqual(["borders:coarse:1", "borders:coarse:0"]);
  });

  it("switches to the fine borders and the detailed rivers zoomed in, as the flat map does", () => {
    const drawn = keys(["rivers", "provinces", "districts"], 6);
    expect(drawn).toContain("rivers:detail:3");
    expect(drawn.slice(-3)).toEqual(["borders:fine:2", "borders:fine:1", "borders:fine:0"]);
  });

  it("keeps the national border with every layer off", () => {
    expect(keys([], 1)).toEqual(["borders:coarse:0"]);
  });

  it("outlines a selected area or river in the accent colour", () => {
    const area = reliefLines(store, new Set(), 1, { kind: "province", row: 2 }, palette).at(-1)!;
    expect(area.key).toBe("selected:province:2:coarse");
    expect(area.segments().length).toBeGreaterThan(0);
    expect(area.colour).toEqual([3, 169, 244]);
    const river = reliefLines(
      store,
      new Set(["rivers"]),
      1,
      { kind: "river", name: "Donau", order: 9 },
      palette,
    ).at(-1)!;
    expect(river.key).toMatch(/^selected:river:Donau:overview/);
  });

  it("lays a theme's grid on the ground, see-through, over the map and under the selection", () => {
    expect(keys(["rivers", "provinces"], 1)).not.toContain("grid");
    const leonida = paletteFor("leonida", LIGHT_THEME);
    const drawn = reliefLines(store, new Set(), 1, { kind: "province", row: 2 }, leonida);
    expect(drawn.map((set) => set.key)).toEqual([
      "borders:coarse:0",
      "grid:relief",
      "selected:province:2:coarse",
    ]);
    const grid = drawn[1]!;
    expect(grid.alpha).toBe(leonida.grid!.lineAlpha);
    expect(grid.width).toBe(1);
    // Eleven lines down and six across, each cut to follow the relief.
    expect(grid.segments().length / 4).toBeGreaterThan(17 * 500);
  });

  it("leaves out the grid where the relief drops off outside the border", () => {
    // A country of one square, on relief that runs on past it, then nothing.
    const [left, right, top, bottom] = [300, 500, 50, 150];
    const country = [Float32Array.from([left, top, right, top, right, bottom, left, bottom])];
    const { columns, rows } = store.relief!;
    const metres = Float32Array.from({ length: columns * rows }, (_, cell) => {
      const x = cell % columns;
      const y = Math.floor(cell / columns);
      return x > left - 4 && x < right + 4 && y > top - 4 && y < bottom + 4 ? 2000 : 0;
    });
    const drawn = gridSegments(country, { columns, rows, metres, peak: 2000 });
    const row = [];
    for (let at = 0; at < drawn.length; at += 4)
      if (drawn[at + 1] === drawn[at + 3] && Math.abs(drawn[at + 1]! - 106) < 2)
        row.push((drawn[at]! + drawn[at + 2]!) / 2);
    expect(row.some((x) => x > left && x < right)).toBe(true);
    expect(row.some((x) => x < left - 6)).toBe(true);
    expect(row.some((x) => x > right + 6)).toBe(true);
    expect(row.filter((x) => (x > left - 3 && x < left) || (x > right && x < right + 3))).toEqual(
      [],
    );
  });

  it("keeps lines as wide on screen as the flat map does, growing a little with zoom", () => {
    const near = reliefLines(store, new Set(), 8, null, palette).at(-1)!;
    const far = reliefLines(store, new Set(), 1, null, palette).at(-1)!;
    expect(far.width).toBe(1.5);
    expect(near.width).toBeGreaterThan(far.width);
  });
});

describe("the fills of the tilted map", () => {
  it("fans each ring from its first point: a ring of n points is n - 2 triangles", () => {
    const rings: Lines = {
      xy: Float32Array.from([0, 0, 4, 0, 4, 3, 0, 3, 1, 1, 2, 1, 2, 2]),
      start: Uint32Array.from([0, 4, 7]),
      count: 2,
      closed: true,
    };
    // Two triangles for the square, one for the triangle.
    expect(Array.from(fansOf(rings))).toEqual([
      0, 0, 4, 0, 4, 3, 0, 0, 4, 3, 0, 3, 1, 1, 2, 1, 2, 2,
    ]);
  });

  it("fills the lakes in the water colour while they are on, and nothing else on the ground", () => {
    const fills = reliefFills(store, new Set(["terrain", "lakes", "glaciers"]), palette);
    expect(fills.map((set) => set.key)).toEqual(["fill:lakes"]);
    const lakes = fills[0]!;
    expect(lakes.colour).toEqual(parseColour(palette.water));
    const triangles = lakes.triangles();
    expect(triangles.length % 6).toBe(0);
    expect(triangles.length).toBe(fansOf(store.lakes!.rings).length);
    expect(reliefFills(store, new Set(["terrain", "glaciers"]), palette)).toEqual([]);
  });
});
