/**
 * Where the towns are lit at night, from where their streets are.
 *
 * The BEV's road network has a class of its own for the streets inside a
 * settlement. Lamps stand along those and nowhere else, so their length in
 * a small cell of the map is a fair measure of its light, and forest, field
 * and mountain stay dark because they have none. The through roads count
 * only where such streets are close by: outside a town they are unlit.
 */

/** Metres of street in each cell, row by row. */
export interface StreetGrid {
  readonly columns: number;
  readonly rows: number;
  /** The streets of the settlement itself. */
  readonly town: Float32Array;
  /** The numbered roads and motorways that run through it. */
  readonly through: Float32Array;
}

/** The brightest a cell gets, by its streets and by the through road in it. */
export const TOWN_LEVELS = 6;
const THROUGH_LEVELS = 2;

/** Less street than this in a cell is a stub or a cut corner. */
const LEAST_TOWN = 60;
/** Less than this in a cell and the eight round it is a farm track. */
const LEAST_AROUND = 260;
/** A through road is lit from here on: in a built-up place, not at a hamlet. */
const LEAST_FOR_THROUGH = 700;
/** Metres of street per level, before the weight for the place: 0.4 in a lone
 *  village, where a level takes some 260 m, and 1.4 in a city, where 75 m do. */
const PER_LEVEL = 105;
/** Half the side, in cells, of the square that tells a city from a village. */
const WIDE = 5;
/** Metres per cell over that square from which a place is as bright as a city. */
const CITY = 260;

/** Sums over any square of a grid, from one pass over it. */
function sums(values: Float32Array, columns: number, rows: number) {
  const table = new Float64Array((columns + 1) * (rows + 1));
  for (let row = 0; row < rows; row += 1) {
    let along = 0;
    for (let column = 0; column < columns; column += 1) {
      along += values[row * columns + column] as number;
      table[(row + 1) * (columns + 1) + column + 1] =
        (table[row * (columns + 1) + column + 1] as number) + along;
    }
  }
  return (column: number, row: number, reach: number): number => {
    const left = Math.max(column - reach, 0);
    const right = Math.min(column + reach + 1, columns);
    const top = Math.max(row - reach, 0) * (columns + 1);
    const bottom = Math.min(row + reach + 1, rows) * (columns + 1);
    const at = (index: number): number => table[index] as number;
    return at(bottom + right) - at(top + right) - at(bottom + left) + at(top + left);
  };
}

/** One value per cell: 0 for dark, else its town level plus (TOWN_LEVELS + 1) × its through level. */
export function lightLevels(grid: StreetGrid): Uint8Array {
  const { columns, rows, town, through } = grid;
  const around = sums(town, columns, rows);
  // Inside a city many a street is a numbered road, so both make it one.
  const all = sums(
    town.map((metres, cell) => metres + (through[cell] as number)),
    columns,
    rows,
  );
  const levels = new Uint8Array(columns * rows);
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const cell = row * columns + column;
      const street = town[cell] as number;
      const road = through[cell] as number;
      if (street < LEAST_TOWN && road < LEAST_TOWN) continue;
      const near = around(column, row, 1);
      let lit = 0;
      if (street >= LEAST_TOWN && near >= LEAST_AROUND) {
        const city = Math.min(1, all(column, row, WIDE) / (2 * WIDE + 1) ** 2 / CITY);
        const lamps = street + (near >= LEAST_FOR_THROUGH ? road : 0);
        lit = Math.min(TOWN_LEVELS, 1 + Math.floor((lamps * (0.4 + city)) / PER_LEVEL));
      }
      const passing =
        road >= LEAST_TOWN && near >= LEAST_FOR_THROUGH
          ? Math.min(THROUGH_LEVELS, 1 + Math.floor(road / 220))
          : 0;
      levels[cell] = lit + (TOWN_LEVELS + 1) * passing;
    }
  }
  return levels;
}

/** The lit cells as pairs: how many dark ones come before it, and its level. */
export function packLevels(levels: Uint8Array): number[] {
  const out: number[] = [];
  let dark = 0;
  for (const level of levels) {
    if (level === 0) {
      dark += 1;
      continue;
    }
    out.push(dark, level);
    dark = 0;
  }
  return out;
}
