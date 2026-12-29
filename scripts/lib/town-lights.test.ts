import { describe, expect, it } from "vite-plus/test";

import { TOWN_LEVELS, lightLevels, packLevels, type StreetGrid } from "./town-lights.ts";

const SIDE = 21;
const at = (x: number, y: number): number => y * SIDE + x;
const grid = (
  town: (x: number, y: number) => number,
  through: (x: number, y: number) => number = () => 0,
): StreetGrid => {
  const fill = (value: (x: number, y: number) => number) =>
    Float32Array.from({ length: SIDE * SIDE }, (_, cell) =>
      value(cell % SIDE, Math.floor(cell / SIDE)),
    );
  return { columns: SIDE, rows: SIDE, town: fill(town), through: fill(through) };
};
const village = (x: number, y: number): number =>
  Math.abs(x - 10) <= 1 && Math.abs(y - 10) <= 1 ? 200 : 0;

describe("the lights of the towns", () => {
  it("light the streets of a place and nothing beside it", () => {
    const levels = lightLevels(grid(village));
    levels.forEach((level, cell) => {
      const lit = village(cell % SIDE, Math.floor(cell / SIDE)) > 0;
      expect(level > 0).toBe(lit);
    });
  });

  it("leave a lone farm's drive dark", () => {
    const levels = lightLevels(grid((x, y) => (x === 10 && y === 10 ? 150 : 0)));
    expect(levels.every((level) => level === 0)).toBe(true);
  });

  it("light a through road inside a place, not on its way there", () => {
    const levels = lightLevels(grid(village, (_, y) => (y === 10 ? 146 : 0)));
    expect(levels[at(10, 10)]).toBeGreaterThan(TOWN_LEVELS);
    expect(levels[at(3, 10)]).toBe(0);
    expect(levels[at(17, 10)]).toBe(0);
  });

  it("make the same street brighter in a city than in a village", () => {
    const city = lightLevels(grid(() => 200))[at(10, 10)]!;
    expect(city).toBeGreaterThan(lightLevels(grid(village))[at(10, 10)]!);
    expect(city).toBeLessThanOrEqual(TOWN_LEVELS);
  });

  it("are packed as the dark run before each lit cell, and its level", () => {
    expect(packLevels(Uint8Array.from([0, 0, 3, 5, 0, 1, 0]))).toEqual([2, 3, 0, 5, 1, 1]);
  });
});
