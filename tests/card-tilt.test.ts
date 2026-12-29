/**
 * @vitest-environment happy-dom
 *
 * The tilted map on the card. happy-dom has no WebGL, so a stand-in for the
 * WebGL renderer is put in its place: what is tested is the card around it,
 * the names and the pin drawn over it, and the hit test through it.
 */
import { afterEach, beforeAll, describe, expect, it, vi } from "vite-plus/test";

import { project } from "../src/map/projection.ts";
import { FLAT, TILT_PITCH, View3D, type Orientation } from "../src/map/view3d.ts";
import {
  $,
  fake,
  hassDe,
  key,
  mount,
  pageLoader,
  requestedIds,
  settle,
  setUp,
  tap,
  tearDown,
  tool,
  type CardInternals,
} from "./card-harness.ts";
import { pinTip } from "./fake-canvas.ts";

interface TiltInternals extends CardInternals {
  _orientation: Orientation;
  _canTilt: boolean;
  _gl: unknown;
  _setPose(pose: { camera: unknown; orientation: Orientation }): void;
}

/** What the card asks of the WebGL renderer, recorded. */
function stubGL(): {
  draws: View3D[];
  lines: string[][];
  fills: string[][];
  drapes: string[];
  backdrops: unknown[];
  lost: boolean;
} & Record<string, unknown> {
  const stub = {
    draws: [] as View3D[],
    lines: [] as string[][],
    fills: [] as string[][],
    drapes: [] as string[],
    backdrops: [] as unknown[],
    lost: false,
    resize: () => undefined,
    setRelief: () => undefined,
    setDrape: (_image: unknown, drape: string) => stub.drapes.push(drape),
    draw: (
      view: View3D,
      lines: ReadonlyArray<{ key: string }>,
      fills: ReadonlyArray<{ key: string }> = [],
      backdrop: unknown = null,
    ) => {
      stub.backdrops.push(backdrop);
      stub.draws.push(view);
      stub.lines.push(lines.map((set) => set.key));
      stub.fills.push(fills.map((set) => set.key));
    },
  };
  return stub;
}

class FakeWebGL2 {}

beforeAll(setUp);
afterEach(() => {
  tearDown();
  // @ts-expect-error -- a stand-in only some tests put up
  delete globalThis.WebGL2RenderingContext;
});

async function mountTilting(
  config: Record<string, unknown> = {},
): Promise<{ card: TiltInternals; gl: ReturnType<typeof stubGL> }> {
  vi.stubGlobal("WebGL2RenderingContext", FakeWebGL2);
  const card = (await mount(config, {
    ...hassDe,
    config: { latitude: 47.2692, longitude: 11.4041 },
  })) as TiltInternals;
  card._canTilt = true;
  const gl = stubGL();
  card._gl = gl;
  await settle(card);
  return { card, gl };
}

describe("without WebGL 2", () => {
  it("offers no 3D view and stays flat", async () => {
    const card = (await mount()) as TiltInternals;
    expect(tool(card, "3D-Ansicht")).toBeUndefined();
    expect($(card, "canvas.relief")).toBeNull();
    expect(card._orientation).toEqual(FLAT);
  });

  it("goes back to flat when the browser has the API but no context", async () => {
    vi.stubGlobal("WebGL2RenderingContext", FakeWebGL2);
    const card = (await mount()) as TiltInternals;
    expect(tool(card, "3D-Ansicht")).toBeDefined();
    card._setPose({ camera: card._camera, orientation: { pitch: 0.5, bearing: 0 } });
    card._drawNow();
    await settle(card);
    expect(card._canTilt).toBe(false);
    expect(card._orientation).toEqual(FLAT);
    expect(tool(card, "3D-Ansicht")).toBeUndefined();
  });
});

describe("the tilted map", () => {
  it("tilts from its button, and says it is pressed", async () => {
    const { card } = await mountTilting();
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    tool(card, "3D-Ansicht").click();
    await settle(card);
    expect(card._orientation.pitch).toBeCloseTo(TILT_PITCH);
    expect(tool(card, "3D-Ansicht").getAttribute("aria-pressed")).toBe("true");
    tool(card, "3D-Ansicht").click();
    await settle(card);
    expect(card._orientation).toEqual(FLAT);
  });

  it("draws the relief with WebGL, loads it, and lays only the fills over it: lines are drawn sharp", async () => {
    const { card, gl } = await mountTilting();
    card._setPose({ camera: card._camera, orientation: { pitch: 0.8, bearing: 0.3 } });
    card._drawNow();
    await settle(card);
    expect(gl.draws.length).toBeGreaterThan(0);
    expect(pageLoader().state("relief")).not.toBe("idle");
    expect(gl.drapes.at(-1)).toContain("|terrain|");
    expect(gl.drapes.at(-1)).not.toMatch(/rivers|provinces|cities|lakes/);
    // The lakes are fills on the ground, not pixels of the cloth.
    expect(gl.fills.at(-1)).toEqual(["fill:lakes"]);
    const lines = gl.lines.at(-1)!;
    expect(lines.some((line) => line.startsWith("rivers:"))).toBe(true);
    expect(lines).toContain("borders:coarse:1");
    // The national border last, over the others.
    expect(lines.at(-1)).toBe("borders:coarse:0");
    expect($(card, "canvas.relief")?.hidden).toBe(false);
  });

  it("leaves abroad clear on the default theme, and shows Leonida's sea and grid there", async () => {
    const plain = await mountTilting();
    plain.card._setPose({ camera: plain.card._camera, orientation: { pitch: 0.8, bearing: 0 } });
    plain.card._drawNow();
    await settle(plain.card);
    expect(plain.gl.backdrops.at(-1)).toBeNull();
    expect(plain.gl.lines.at(-1)!.join()).not.toContain("grid");

    const { card, gl } = await mountTilting({ theme: "leonida" });
    card._setPose({ camera: card._camera, orientation: { pitch: 0.8, bearing: 0 } });
    card._drawNow();
    await settle(card);
    expect(gl.backdrops.at(-1)).toEqual([1, 171, 200]);
    expect(gl.lines.at(-1)!.join()).toContain("grid");
    // The theme is part of what the cloth shows, so switching it redraws the cloth.
    expect(gl.drapes.at(-1)).toContain("|leonida|");
  });

  it("lays the glaciers over the relief and fills the lakes on it, only while they are on", async () => {
    const { card, gl } = await mountTilting({ layers: ["terrain", "lakes", "glaciers"] });
    card._setPose({ camera: card._camera, orientation: { pitch: 0.8, bearing: 0.3 } });
    card._drawNow();
    await settle(card);
    expect(gl.drapes.at(-1)).toContain("|terrain,glaciers|");
    expect(gl.fills.at(-1)).toEqual(["fill:lakes"]);
    expect(new Set(requestedIds())).toContain("glaciers");
    expect(new Set(requestedIds())).toContain("lakes");
    const off = await mountTilting({ layers: ["terrain", "provinces"] });
    off.card._setPose({ camera: off.card._camera, orientation: { pitch: 0.8, bearing: 0.3 } });
    off.card._drawNow();
    await settle(off.card);
    expect(off.gl.drapes.at(-1)).toContain("|terrain|");
    expect(off.gl.fills.at(-1)).toEqual([]);
  });

  it("draws the names upright over it, where their ground is seen", async () => {
    const { card, gl } = await mountTilting();
    card._setPose({ camera: card._camera, orientation: { pitch: 0.8, bearing: 0.3 } });
    fake.reset();
    card._drawNow();
    expect(fake.texts()).toContain("Wien");
    // Nothing of the flat map: no filled land on this canvas.
    expect(fake.named("fill").every((call) => call.fillStyle !== "rgb(0, 0, 0)")).toBe(true);
    const view = gl.draws.at(-1)!;
    expect(view.scale).toBe(card._camera!.k);
  });

  it("keeps the pin on its ground point", async () => {
    const { card, gl } = await mountTilting({ show_location: true });
    card._setPose({ camera: card._camera, orientation: { pitch: 0.9, bearing: -0.4 } });
    fake.reset();
    card._drawNow();
    const view = gl.draws.at(-1)!;
    const [x, y] = project(47.2692, 11.4041);
    const expected = view.projectGround(pageLoader().store.relief, x, y)!;
    const tip = pinTip(fake)!;
    expect(tip[0]).toBeCloseTo(expected[0]);
    expect(tip[1]).toBeCloseTo(expected[1]);
  });

  it("selects what is tapped through the tilt", async () => {
    const { card, gl } = await mountTilting({ layers: ["terrain", "provinces"] });
    card._setPose({ camera: card._camera, orientation: { pitch: 0.7, bearing: 0 } });
    card._drawNow();
    await settle(card);
    const view = gl.draws.at(-1)!;
    // Somewhere in Upper Austria, away from any town.
    const [x, y] = project(48.05, 13.75);
    const pixel = view.projectGround(pageLoader().store.relief, x, y)!;
    await tap(card, pixel[0], pixel[1]);
    expect(card._selection).toEqual({ kind: "province", row: 3 });
  });

  it("turns with Shift and the arrows, and faces north again from the compass", async () => {
    const { card } = await mountTilting();
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    await key(card, "ArrowLeft", { shiftKey: true });
    expect(card._orientation.bearing).toBeGreaterThan(0);
    $(card, "button.compass")!.click();
    await settle(card);
    expect(card._orientation).toEqual(FLAT);
    expect($(card, "button.compass")?.getAttribute("aria-label")).toBe("Nach Norden ausrichten");
  });

  it("goes flat again on reset", async () => {
    const { card } = await mountTilting();
    card._setPose({ camera: card._camera, orientation: { pitch: 0.7, bearing: 1 } });
    await key(card, "0");
    expect(card._orientation).toEqual(FLAT);
    expect($(card, "canvas.relief")?.hidden).toBe(true);
  });
});
