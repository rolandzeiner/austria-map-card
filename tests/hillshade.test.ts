/** The hill shading of the flat map: lit from the north-west, clear on the flat. */
import { describe, expect, it } from "vite-plus/test";

import type { Relief } from "../src/layers/store.ts";
import { shadePixels } from "../src/map/hillshade.ts";

const SIDE = 5;
const relief = (height: (x: number, y: number) => number): Relief => {
  const metres = Float32Array.from({ length: SIDE * SIDE }, (_, index) =>
    height(index % SIDE, Math.floor(index / SIDE)),
  );
  return { columns: SIDE, rows: SIDE, metres, peak: Math.max(...metres) };
};
/** The middle pixel: its grey, and how much of it is laid on. */
const middle = (ground: Relief, strength = 0.6): [grey: number, alpha: number] => {
  const at = Math.floor((SIDE * SIDE) / 2) * 4;
  const pixels = shadePixels(ground, strength);
  return [pixels[at] as number, pixels[at + 3] as number];
};

describe("the hill shading", () => {
  it("leaves flat ground clear", () => {
    expect(
      shadePixels(
        relief(() => 800),
        0.6,
      ).every((value) => value === 0),
    ).toBe(true);
  });

  it("darkens a slope that falls to the south-east and lights one that faces north-west", () => {
    const away = middle(relief((x, y) => 2000 - (x + y) * 100));
    const facing = middle(relief((x, y) => (x + y) * 100));
    expect(away[0]).toBe(0);
    expect(away[1]).toBeGreaterThan(20);
    expect(facing[0]).toBe(255);
    expect(facing[1]).toBeGreaterThan(20);
  });

  it("turns a slope in shadow towards the theme's shadow colour, and lights it white", () => {
    const at = Math.floor((SIDE * SIDE) / 2) * 4;
    const pixel = (rise: number) =>
      [
        ...shadePixels(
          relief((x, y) => 2000 + (x + y) * rise),
          0.6,
          [47, 95, 152],
        ),
      ].slice(at, at + 3);
    expect(pixel(-100)).toEqual([47, 95, 152]);
    expect(pixel(100)).toEqual([255, 255, 255]);
  });

  it("shades a steeper slope and a higher strength more", () => {
    const slope = (rise: number): Relief => relief((x, y) => 4000 - (x + y) * rise);
    expect(middle(slope(200))[1]).toBeGreaterThan(middle(slope(50))[1]);
    expect(middle(slope(100), 0.8)[1]).toBeGreaterThan(middle(slope(100), 0.4)[1]);
  });
});
