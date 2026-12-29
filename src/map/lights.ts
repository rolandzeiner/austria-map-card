/**
 * The lights of the towns, for a theme that shows the country at night: the
 * streets of every settlement as the lamps along them, from orbit.
 *
 * Where there is light comes from the data (`TownLights`): cells of 146 m,
 * lit by the metres of town street in them. The streets themselves would be
 * far too much to load, so close up they are made up: strings of lamps from
 * each lit cell to its lit neighbours, by chance but always the same, over a
 * faint shine on the ground. The ground is bent a little, so the squares of
 * the grid don't show. Light reaches a cell or so past the lit ones and is
 * gone, so the land between towns stays dark.
 *
 * The lamps are painted into square tiles, at the resolution the zoom asks
 * for, and the tiles are kept: a frame then costs a few `drawImage`, however
 * many lamps are in it.
 */
import type { TownLights } from "../layers/store.ts";
import type { Box } from "./camera.ts";
import { css, type Lights, type Rgb } from "./palette.ts";

/** Pixels along a side of a tile. */
export const TILE = 512;
/** The finest resolution a tile is painted at, in pixels per map unit; the
 *  others are the powers of two below it. */
const FINEST = 32;
/** Pixels round a tile for the glow that reaches out of it. */
const MARGIN = 64;
/** One layer of the glow round the lights: how far it is blurred, in pixels, and how strong it is. */
type Glow = readonly [blur: number, strength: number];
/** From far off the glow makes the towns shine and gives the cities an aura. */
const GLOW_FAR: readonly Glow[] = [
  [7, 0.8],
  [26, 0.8],
  [60, 0.6],
];
/** Close up as much would drown their streets. */
const GLOW_NEAR: readonly Glow[] = [
  [7, 0.18],
  [26, 0.17],
];
/** Pictures of tiles kept, some 65 MB; more only where one frame needs more. */
const KEPT = 40;

/** The resolution from which single lamps are painted; below it a cell is a pixel or less. */
const LAMPS_FROM = 8;
/** Lamps along the way from one cell to the next, 146 m on average. */
const SPACING = 5;

/** The resolution to paint at for `pixels` device pixels per map unit: the
 *  nearest power of two up to FINEST. Closer up, the tiles are enlarged. */
export const resolutionFor = (pixels: number): number =>
  Math.min(FINEST, Math.max(1, 2 ** Math.round(Math.log2(pixels))));

/** A repeatable number from 0 to 1 for lamp `lamp` of a cell (Mulberry32's mixing step). */
function chance(cell: number, lamp: number): number {
  let mixed = (Math.imul(cell + 1, 0x9e3779b1) ^ Math.imul(lamp + 1, 0x85ebca6b)) >>> 0;
  mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
  mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
  return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
}

/** Cells from one bend of the ground to the next, and how far it is bent. */
const BEND = 3;
const BENT = 0.55;

/**
 * How far the ground is shifted at a point, in cells: smooth noise. The data
 * is a grid of squares, and shifted by this its rows and edges are no longer
 * straight, as no town's are.
 */
function bend(x: number, y: number): readonly [number, number] {
  const [column, row] = [Math.floor(x / BEND), Math.floor(y / BEND)];
  const ease = (t: number): number => t * t * (3 - 2 * t);
  const [u, v] = [ease(x / BEND - column), ease(y / BEND - row)];
  const noise = (which: number): number => {
    const at = (dx: number, dy: number): number =>
      chance((row + dy + 1) * 8192 + column + dx + 1, which);
    const upper = at(0, 0) * (1 - u) + at(1, 0) * u;
    const lower = at(0, 1) * (1 - u) + at(1, 1) * u;
    return (upper * (1 - v) + lower * v - 0.5) * 2 * BENT;
  };
  return [noise(101), noise(102)];
}

/** The weights of three neighbouring cells for a point `t` across the middle
 *  one: a quadratic B-spline, which rounds every corner off. */
const weights = (t: number): readonly [number, number, number] => [
  (1 - t) ** 2 / 2,
  0.75 - (t - 0.5) ** 2,
  t ** 2 / 2,
];

/** Where light is added up before it becomes pixels: red, green and blue per pixel. */
class Exposure {
  public lit = false;
  private readonly sum = new Float32Array(TILE * TILE * 3);

  /** Add light to one pixel, if it is on the tile. */
  public add(x: number, y: number, colour: Rgb, light: number): void {
    if (x < 0 || y < 0 || x >= TILE || y >= TILE || light === 0) return;
    const at = (y * TILE + x) * 3;
    for (let channel = 0; channel < 3; channel += 1)
      this.sum[at + channel] =
        (this.sum[at + channel] as number) + ((colour[channel] as number) / 255) * light;
    this.lit = true;
  }

  /** Add a point of light between pixels, shared among the four it touches. */
  public spot(x: number, y: number, colour: Rgb, light: number): void {
    const [left, top] = [Math.floor(x - 0.5), Math.floor(y - 0.5)];
    const [right, down] = [x - 0.5 - left, y - 0.5 - top];
    this.add(left, top, colour, light * (1 - right) * (1 - down));
    this.add(left + 1, top, colour, light * right * (1 - down));
    this.add(left, top + 1, colour, light * (1 - right) * down);
    this.add(left + 1, top + 1, colour, light * right * down);
  }

  /** RGBA. Like film: the more light, the paler its colour, and never more
   *  than full. A pixel without light stays clear. */
  public develop(): Uint8ClampedArray<ArrayBuffer> {
    const { sum } = this;
    const pixels = new Uint8ClampedArray(TILE * TILE * 4);
    for (let from = 0, to = 0; from < sum.length; from += 3, to += 4) {
      const most = Math.max(sum[from] as number, sum[from + 1] as number, sum[from + 2] as number);
      if (most === 0) continue;
      const pale = 0.8 * (1 - Math.exp(-most * most * 0.12));
      for (let channel = 0; channel < 3; channel += 1) {
        const hue = (sum[from + channel] as number) / most;
        pixels[to + channel] = (hue + (1 - hue) * pale) * 255;
      }
      pixels[to + 3] = (1 - Math.exp(-most)) * 255;
    }
    return pixels;
  }
}

/** The pixels of one tile, RGBA, or null for a tile without a light. */
export function lightPixels(
  grid: TownLights,
  lights: Lights,
  resolution: number,
  tileX: number,
  tileY: number,
): Uint8ClampedArray<ArrayBuffer> | null {
  const { perUnit, columns, rows, town, levels } = grid;
  const span = (TILE / resolution) * perUnit;
  const side = resolution / perUnit;
  const [left, top] = [tileX * span, tileY * span];
  const at = (column: number, row: number): number =>
    column < 0 || row < 0 || column >= columns || row >= rows
      ? 0
      : (levels[row * columns + column] as number);
  const film = new Exposure();
  const streets = (level: number): number => level % (town + 1);
  const through = (level: number): number => Math.floor(level / (town + 1));

  if (resolution < LAMPS_FROM) {
    // A cell is a pixel or a part of one: its light in one spot. That
    // shrinks more slowly than the cell, or villages would vanish from far off.
    const worth = 0.8 * side ** 0.8;
    for (let row = top; row < Math.min(top + span, rows); row += 1) {
      for (let column = left; column < Math.min(left + span, columns); column += 1) {
        const level = levels[row * columns + column] as number;
        if (level === 0) continue;
        const x = Math.floor((column - left) * side);
        const y = Math.floor((row - top) * side);
        const uneven = 0.5 + chance(row * columns + column, 0);
        const bright = streets(level) / town;
        film.add(x, y, lights.glow, worth * uneven * (0.5 + 0.9 * bright));
        film.add(x, y, lights.core, worth * uneven * 2.2 * bright ** 3);
        film.add(x, y, lights.road, worth * 0.7 * through(level));
      }
    }
    return film.lit ? film.develop() : null;
  }

  /** A point of the grid where the bend puts it. */
  const bent = (x: number, y: number): readonly [number, number] => {
    const [dx, dy] = bend(x, y);
    return [x + dx, y + dy];
  };
  /** The crossing in a cell, in cells; the streets run from one to the next. */
  const crossing = (column: number, row: number): readonly [number, number] => {
    const cell = row * columns + column;
    return bent(column + 0.04 + 0.92 * chance(cell, 0), row + 0.04 + 0.92 * chance(cell, 1));
  };
  const lamp = (x: number, y: number, colour: Rgb, light: number): void =>
    film.spot((x - left) * side, (y - top) * side, colour, light);
  /** A street between the crossings of two lit cells: neighbours or, for a
   *  diagonal, in a square of four lit ones. So none crosses dark ground. */
  const street = (column: number, row: number, nextColumn: number, nextRow: number): void => {
    const [here, there] = [at(column, row), at(nextColumn, nextRow)];
    if (here === 0 || there === 0) return;
    const road = Math.min(through(here), through(there));
    const dense = (streets(here) + streets(there)) / 2 / town;
    const seed = (row * columns + column) * 9 + (nextRow - row) * 3 + (nextColumn - column);
    // Not every pair of neighbours is joined, or the town would be a net.
    if (road === 0 && chance(seed, 5) < 0.3) return;
    const [x, y] = crossing(column, row);
    const [toX, toY] = crossing(nextColumn, nextRow);
    const count = Math.max(2, Math.round(Math.hypot(toX - x, toY - y) * SPACING));
    // One street has one kind of lamp, whiter where the town is denser.
    const colour =
      road > 0 ? lights.road : chance(seed, 6) < 0.6 * dense ? lights.core : lights.glow;
    // Most streets are dim, a few are bright.
    const light =
      (0.24 + 1.5 * dense ** 2 + 0.4 * road) * (0.35 + 1.5 * chance(seed, 7) ** 3) * 0.3 * side;
    for (let step = 0; step < count; step += 1) {
      const along = (step + 0.5) / count;
      lamp(x + (toX - x) * along, y + (toY - y) * along, colour, light);
    }
  };

  // Two cells more on every side: a street between two tiles is on both, and
  // the bend can carry one over the edge.
  for (let row = top - 2; row <= top + span + 1; row += 1) {
    for (let column = left - 2; column <= left + span + 1; column += 1) {
      const level = at(column, row);
      if (level === 0) continue;
      street(column, row, column + 1, row);
      street(column, row, column, row + 1);
      const [east, south] = [at(column + 1, row), at(column, row + 1)];
      const cross = chance(row * columns + column, 4);
      if (east > 0 && south > 0 && at(column + 1, row + 1) > 0 && cross < 0.5) {
        if (cross < 0.25) street(column, row, column + 1, row + 1);
        else street(column + 1, row, column, row + 1);
      }
      const cell = row * columns + column;
      for (let lone = 0; lone < 1 + streets(level) / 2; lone += 1) {
        const colour = chance(cell, 13 + lone * 3) < 0.4 ? lights.core : lights.glow;
        const [x, y] = bent(
          column + 0.1 + 0.8 * chance(cell, 11 + lone * 3),
          row + 0.1 + 0.8 * chance(cell, 12 + lone * 3),
        );
        lamp(x, y, colour, 0.25 * side * (0.5 + chance(cell, 10)));
      }
    }
  }

  // The shine on the ground, blended over 3 × 3 cells: it runs out softly
  // beyond the last street and fades round a dark spot. Worked out for the
  // tile's cells and two more on every side, as far as it can come from.
  const wide = span + 4;
  const shine = new Float32Array(wide * wide);
  for (let row = 0; row < wide; row += 1) {
    for (let column = 0; column < wide; column += 1) {
      const level = at(left + column - 2, top + row - 2);
      if (level > 0) shine[row * wide + column] = 0.05 + 0.6 * (streets(level) / town) ** 2.5;
    }
  }
  const near = (column: number, row: number): boolean => {
    for (let y = row; y < row + 5; y += 1)
      for (let x = column; x < column + 5; x += 1)
        if ((shine[y * wide + x] as number) > 0) return true;
    return false;
  };
  for (let row = 0; row < span; row += 1) {
    for (let column = 0; column < span; column += 1) {
      if (!near(column, row)) continue;
      // The bend hardly changes within a cell: straight between its corners.
      const [x0, y0] = bend(left + column, top + row);
      const [x1, y1] = bend(left + column + 1, top + row);
      const [x2, y2] = bend(left + column, top + row + 1);
      const [x3, y3] = bend(left + column + 1, top + row + 1);
      for (let dy = 0; dy < side; dy += 1) {
        const v = (dy + 0.5) / side;
        for (let dx = 0; dx < side; dx += 1) {
          const u = (dx + 0.5) / side;
          const byX = (x0 * (1 - u) + x1 * u) * (1 - v) + (x2 * (1 - u) + x3 * u) * v;
          const byY = (y0 * (1 - u) + y1 * u) * (1 - v) + (y2 * (1 - u) + y3 * u) * v;
          const [fromX, fromY] = [column + 2 + u - byX, row + 2 + v - byY];
          const [overX, overY] = [Math.floor(fromX), Math.floor(fromY)];
          const across = weights(fromX - overX);
          const down = weights(fromY - overY);
          let value = 0;
          for (let j = 0; j < 3; j += 1) {
            const line = (overY + j - 1) * wide + overX - 1;
            value +=
              (down[j] as number) *
              (across[0] * (shine[line] as number) +
                across[1] * (shine[line + 1] as number) +
                across[2] * (shine[line + 2] as number));
          }
          film.add(column * side + dx, row * side + dy, lights.glow, value);
        }
      }
    }
  }
  return film.lit ? film.develop() : null;
}

/** A new canvas of a size, to paint a tile on. */
type TileCanvas = (
  width: number,
  height: number,
) => CanvasImageSource & { getContext(kind: "2d"): CanvasRenderingContext2D | null };

/**
 * A tile as a picture, MARGIN wider on every side: its pixels and the glow
 * round them, which is the canvas's own blurred shadow. Where two tiles meet
 * their glows overlap and add up to the one there would be without a seam.
 */
function paintTile(
  pixels: Uint8ClampedArray<ArrayBuffer>,
  colour: Rgb,
  glow: readonly Glow[],
  createCanvas: TileCanvas,
): CanvasImageSource | null {
  const sharp = createCanvas(TILE, TILE);
  const image = createCanvas(TILE + 2 * MARGIN, TILE + 2 * MARGIN);
  const [from, to] = [sharp.getContext("2d"), image.getContext("2d")];
  if (from === null || to === null) return null;
  const data = from.createImageData(TILE, TILE);
  data.data.set(pixels);
  from.putImageData(data, 0, 0);
  to.globalCompositeOperation = "lighter";
  // Only the shadows first: the picture that casts them stands off the canvas.
  const away = 2 * TILE;
  to.shadowOffsetX = away;
  for (const [blur, strength] of glow) {
    to.shadowBlur = blur;
    to.shadowColor = css(colour, strength);
    to.drawImage(sharp, MARGIN - away, MARGIN);
  }
  to.shadowColor = "transparent";
  to.drawImage(sharp, MARGIN, MARGIN);
  return image;
}

const keyOf = (resolution: number, x: number, y: number): string => `${resolution}/${x}/${y}`;

/** The tiles painted so far, for one grid of lights and one palette. */
export class LightTiles {
  public readonly grid: TownLights;
  public readonly lights: Lights;
  private readonly createCanvas: TileCanvas;
  /** Least recently drawn first; null for a tile without a light. */
  private readonly tiles = new Map<string, CanvasImageSource | null>();
  /** The resolution at which the lights were last there whole. */
  private shown: number | undefined;

  public constructor(grid: TownLights, lights: Lights, createCanvas: TileCanvas) {
    this.grid = grid;
    this.lights = lights;
    this.createCanvas = createCanvas;
  }

  /**
   * Draw the lights in view. The context is in map units, `pixels` device
   * pixels to one of them. Painting stops after `budget` milliseconds, one
   * tile at the least: until the rest is painted, by the next calls, the
   * lights last shown whole stand in at their own resolution. True once
   * everything in view is there.
   */
  public draw(ctx: CanvasRenderingContext2D, box: Box, pixels: number, budget = Infinity): boolean {
    const resolution = resolutionFor(pixels);
    const view = this.inView(box, resolution);
    const start = performance.now();
    let painted = false;
    let whole = true;
    for (const [x, y] of view) {
      if (this.tiles.has(keyOf(resolution, x, y))) continue;
      if (painted && performance.now() - start >= budget) {
        whole = false;
        break;
      }
      this.tiles.set(keyOf(resolution, x, y), this.paint(resolution, x, y));
      painted = true;
    }
    if (whole) this.shown = resolution;
    const stand = this.shown ?? resolution;
    const used = new Set(view.map(([x, y]) => keyOf(resolution, x, y)));
    const span = TILE / stand;
    const margin = MARGIN / stand;
    const across = span + 2 * margin;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.imageSmoothingQuality = "high";
    for (const [x, y] of stand === resolution ? view : this.inView(box, stand)) {
      const key = keyOf(stand, x, y);
      const tile = this.tiles.get(key);
      if (tile === undefined || tile === null) continue;
      used.add(key);
      ctx.drawImage(tile, x * span - margin, y * span - margin, across, across);
      // Set again, it moves to the end: the tiles drawn last are kept longest.
      this.tiles.delete(key);
      this.tiles.set(key, tile);
    }
    ctx.restore();
    this.drop(used);
    return whole;
  }

  /** The tiles whose lights or glow reach into a box, as column and row. */
  private inView(box: Box, resolution: number): [number, number][] {
    const span = TILE / resolution;
    const margin = MARGIN / resolution;
    const { columns, rows, perUnit } = this.grid;
    const first = (edge: number): number => Math.max(0, Math.floor((edge - margin) / span));
    const last = (edge: number, cells: number): number =>
      Math.floor(Math.min(edge + margin, cells / perUnit - 1e-6) / span);
    const tiles: [number, number][] = [];
    for (let y = first(box[1]); y <= last(box[3], rows); y += 1)
      for (let x = first(box[0]); x <= last(box[2], columns); x += 1) tiles.push([x, y]);
    return tiles;
  }

  /** Drop the pictures drawn longest ago, but none that this frame needed. */
  private drop(used: ReadonlySet<string>): void {
    let pictures = 0;
    for (const tile of this.tiles.values()) if (tile !== null) pictures += 1;
    for (const [key, tile] of this.tiles) {
      if (pictures <= KEPT) break;
      if (tile === null || used.has(key)) continue;
      this.tiles.delete(key);
      pictures -= 1;
    }
  }

  private paint(resolution: number, x: number, y: number): CanvasImageSource | null {
    const pixels = lightPixels(this.grid, this.lights, resolution, x, y);
    if (pixels === null) return null;
    const glow = resolution < LAMPS_FROM ? GLOW_FAR : GLOW_NEAR;
    return paintTile(pixels, this.lights.glow, glow, this.createCanvas);
  }
}
