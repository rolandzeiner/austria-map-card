/**
 * Hill shading for the flat map, for a theme that asks for it: the light and
 * the slopes of the tilted map (relief-gl.ts), worked out once per relief
 * and theme into a picture of one pixel per cell that is laid over the terrain.
 *
 * A pixel is white or the shadow's colour, and its alpha says how much:
 * black at alpha a multiplies the colour under it by 1 − a. Flat ground
 * is clear, so the plains keep the theme's exact colours.
 */
import type { Relief } from "../layers/store.ts";
import type { Rgb } from "./palette.ts";
import { LIGHT } from "./relief-gl.ts";
import { METRES_PER_UNIT } from "./view3d.ts";

/** How much the slopes are steepened before they are lit. The 3D view does
 *  the same to its mountains; without it a 585 m grid barely shades. */
const STRETCH = 2.5;

/** RGBA pixels, one per cell of the relief, at a strength from 0 to 1. */
export function shadePixels(
  relief: Relief,
  strength: number,
  shadow: Rgb = [0, 0, 0],
): Uint8ClampedArray<ArrayBuffer> {
  const { columns, rows, metres } = relief;
  const pixels = new Uint8ClampedArray(columns * rows * 4);
  const [lx, ly, lz] = LIGHT as unknown as readonly [number, number, number];
  // The slope is a difference over two cells, a cell being one map unit.
  const run = (STRETCH / METRES_PER_UNIT) * 0.5;
  for (let row = 0; row < rows; row += 1) {
    const up = Math.max(row - 1, 0) * columns;
    const down = Math.min(row + 1, rows - 1) * columns;
    const here = row * columns;
    for (let column = 0; column < columns; column += 1) {
      const west = metres[here + Math.max(column - 1, 0)] as number;
      const east = metres[here + Math.min(column + 1, columns - 1)] as number;
      const nx = (west - east) * run;
      const ny = ((metres[up + column] as number) - (metres[down + column] as number)) * run;
      const light = (nx * lx + ny * ly + lz) / Math.sqrt(nx * nx + ny * ny + 1);
      const shade = strength * (light - lz);
      const at = (here + column) * 4;
      if (shade > 0) pixels.fill(255, at, at + 3);
      else if (shade < 0) pixels.set(shadow, at);
      pixels[at + 3] = Math.abs(shade) * 255;
    }
  }
  return pixels;
}
