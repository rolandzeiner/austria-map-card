/** The lights of the towns: how large and bright, where, and when they are on. */
import { describe, expect, it } from "vite-plus/test";

import { homeCamera } from "../src/map/camera.ts";
import { drawLights, glowReach, glowStrength } from "../src/map/lights.ts";
import { LIGHT_THEME } from "../src/map/palette.ts";
import { MAP_HEIGHT, MAP_WIDTH } from "../src/map/projection.ts";
import { MapRenderer, type RenderState } from "../src/map/renderer.ts";
import { paletteFor } from "../src/map/themes.ts";
import type { LayerId, ThemeId } from "../src/types.ts";
import { storeWith } from "./chunks.ts";
import { fakeCanvas, fakeContext, fakePath } from "./fake-canvas.ts";

const store = storeWith();
const places = store.places!;
const size = { width: 760, height: 403 };

describe("a town's light", () => {
  it("is larger and brighter the more people live there", () => {
    expect(glowReach(2_000_000, 1)).toBeGreaterThan(glowReach(20_000, 1));
    expect(glowReach(20_000, 1)).toBeGreaterThan(glowReach(1_000, 1));
    expect(glowStrength(100_000)).toBeGreaterThan(glowStrength(1_000));
    expect(glowStrength(5_000_000)).toBe(1);
    expect(glowStrength(0)).toBeGreaterThan(0);
  });

  it("never gets too small to see, and close up grows slower than the map", () => {
    expect(glowReach(10, 0.4) * 0.4).toBeGreaterThan(2);
    expect(glowReach(100_000, 12)).toBeLessThan(glowReach(100_000, 3));
    expect(glowReach(100_000, 12) * 12).toBeGreaterThan(glowReach(100_000, 3) * 3);
  });

  it("is stamped once for every place in view, and for none out of it", () => {
    const fake = fakeContext();
    drawLights(fake.ctx, {} as CanvasImageSource, places, [0, 0, MAP_WIDTH, MAP_HEIGHT], 1);
    expect(fake.named("drawImage")).toHaveLength(places.count);
    fake.reset();
    drawLights(fake.ctx, {} as CanvasImageSource, places, [-900, -900, -800, -800], 1);
    expect(fake.named("drawImage")).toHaveLength(0);
  });
});

describe("the lights on the map", () => {
  const stamps = (theme: ThemeId, layers: LayerId[], extra: Partial<RenderState> = {}): number => {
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
    expect(stamps("night", ["cities"])).toBe(places.count);
    expect(stamps("night", ["rivers"])).toBe(0);
    expect(stamps("winter", ["cities"])).toBe(0);
  });

  it("go into the picture for the tilted map when the card says so", () => {
    expect(stamps("night", [], { fillsOnly: true, lights: true })).toBe(places.count);
    expect(stamps("night", [], { fillsOnly: true, lights: false })).toBe(0);
  });
});
