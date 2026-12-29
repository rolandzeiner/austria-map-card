/**
 * The lights of the towns, for a theme that shows the country at night:
 * every place a glow on the ground, as large and as bright as its
 * population makes it.
 *
 * One glow is painted once, into a small canvas, and stamped for each
 * place: two thousand stamps a frame are cheap, two thousand gradients are
 * not. They are added up ("lighter"), so where towns stand close their
 * light runs together, as it does from orbit.
 */
import type { Places } from "../layers/store.ts";
import type { Box } from "./camera.ts";
import { css, type Lights } from "./palette.ts";

/** Pixels across of the painted glow. */
export const GLOW_SIZE = 128;
/** The scale from which a glow grows slower than the map: close up it would
 *  flood the whole view. */
const CLOSE = 3;
/** No light is smaller on screen than this, in pixels. */
const SMALLEST = 2.2;

/** How far a place's light reaches at a scale, in map units. */
export function glowReach(residents: number, scale: number): number {
  const reach = 3.4 * (Math.max(residents, 50) / 1000) ** 0.36;
  return Math.max(reach * Math.min(1, Math.sqrt(CLOSE / scale)), SMALLEST / scale);
}

/** How bright a place is, from a hamlet to a city. */
export const glowStrength = (residents: number): number =>
  Math.min(1, 0.42 + 0.2 * Math.log10(Math.max(residents, 100) / 100));

/** Paint the one glow: a near-white core in a warm, quickly fading halo. */
export function paintGlow(ctx: CanvasRenderingContext2D, lights: Lights): void {
  const middle = GLOW_SIZE / 2;
  const glow = ctx.createRadialGradient(middle, middle, 0, middle, middle, middle);
  glow.addColorStop(0, css(lights.core));
  glow.addColorStop(0.1, css(lights.core, 0.9));
  glow.addColorStop(0.24, css(lights.glow, 0.62));
  glow.addColorStop(0.5, css(lights.glow, 0.25));
  glow.addColorStop(0.75, css(lights.glow, 0.08));
  glow.addColorStop(1, css(lights.glow, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, GLOW_SIZE, GLOW_SIZE);
}

/** Stamp the glow for every place whose light reaches into view. The context is in map units. */
export function drawLights(
  ctx: CanvasRenderingContext2D,
  glow: CanvasImageSource,
  places: Places,
  box: Box,
  scale: number,
): void {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let row = 0; row < places.count; row += 1) {
    const residents = places.rank[row] as number;
    const x = places.at[row * 2] as number;
    const y = places.at[row * 2 + 1] as number;
    const reach = glowReach(residents, scale);
    if (x + reach < box[0] || x - reach > box[2] || y + reach < box[1] || y - reach > box[3])
      continue;
    ctx.globalAlpha = glowStrength(residents);
    ctx.drawImage(glow, x - reach, y - reach, reach * 2, reach * 2);
  }
  ctx.restore();
}
