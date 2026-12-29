/**
 * Draws the map onto a canvas.
 *
 * Canvas rather than SVG, because the map is panned and zoomed freely and
 * holds more than a hundred thousand vertices once the municipalities are
 * in: an SVG would be laid out and rasterised whole on every frame. Here a
 * frame strokes only the tiles in view, line widths stay constant on screen
 * by dividing them by the scale, and every path is built once and kept.
 *
 * Nothing in this file touches the DOM beyond the 2D context it is handed,
 * so the preview script draws real frames with it in Node.
 */
import { drawBorders } from "../layers/borders.ts";
import { LAYERS, useFineBorders, type DrawContext } from "../layers/registry.ts";
import { roadBox, roadLines, roadNear } from "../layers/roads.ts";
import { riverBox, riverLines, riverNear } from "../layers/rivers.ts";
import { grown } from "../layers/scales.ts";
import type { MapStore, Relief } from "../layers/store.ts";
import type { LayerId } from "../types.ts";
import { toMap, toScreen, visibleBox, type Box, type Camera, type Size } from "./camera.ts";
import { drawGrid, drawRuler, rulerInset } from "./grid.ts";
import { LightTiles } from "./lights.ts";
import { drawLabels, type DrawnCity, type Feature } from "./labels.ts";
import { shadePixels } from "./hillshade.ts";
import type { Lights, Palette, Sea } from "./palette.ts";
import { drawPin } from "./pin.ts";
import { MAP_HEIGHT, MAP_WIDTH, type MapPoint } from "./projection.ts";
import type { View3D } from "./view3d.ts";
import { ShapeCache, traceLines, traceRings, type PathFactory } from "./tiles.ts";

export interface RenderState {
  readonly camera: Camera;
  readonly layers: ReadonlySet<LayerId>;
  readonly showLabels: boolean;
  readonly selection: Feature | null;
  /** Where the "you are here" pin goes, in map units; null for no pin. */
  readonly here: MapPoint | null;
  /**
   * Only what fills an area: land, terrain, glaciers, a selected area's tint,
   * and the town lights if `lights` is set. For the picture laid over the
   * tilted map, which draws its lines itself.
   */
  readonly fillsOnly?: boolean;
  /** Whether a theme that lights the towns does so. Follows the towns layer
   *  unless given: the picture for the tilted map has no towns of its own. */
  readonly lights?: boolean;
  /** Milliseconds a frame may spend painting lights; without it they are
   *  painted whole. See `unfinished`. */
  readonly lightBudget?: number;
}

/** The part of a canvas element the renderer uses. */
interface CanvasLike {
  width: number;
  height: number;
  getContext(type: "2d"): CanvasRenderingContext2D | null;
}

/** Makes the off-screen canvases: the hill shading's picture and the tiles of the town lights. */
type CanvasFactory = (width: number, height: number) => CanvasLike & CanvasImageSource;

const documentCanvas: CanvasFactory = (width, height) =>
  Object.assign(document.createElement("canvas"), { width, height });

/** The widest a band of shallow water is stroked, in pixels: far in, a band
 *  as wide as its ground would be a stroke many canvases across. */
const SHELF_MOST = 150;

/** The scale up to which hill shading shows at full strength. */
const SHADE_FULL = 2;

/** How near a tap has to be, in pixels. */
const CITY_REACH = 12;
const RIVER_REACH = 7;
/** Map units shown on either side of a town by "zoom here". */
const CITY_SURROUNDINGS = 14;

export class MapRenderer {
  public readonly store: MapStore;
  private readonly canvas: CanvasLike;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly shapes: ShapeCache;
  private readonly createCanvas: CanvasFactory;
  private palette: Palette | undefined;
  /** The painted lights of the towns; they know what they were made from. */
  private lights: LightTiles | undefined;
  private lightsWhole = true;
  /** The hill shading, and the relief and palette it was made from. */
  private shading: { relief: Relief; palette: Palette; image: CanvasImageSource } | undefined;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private cities: DrawnCity[] = [];
  /** The 3D view of the last frame, if it was tilted: taps are picked through it. */
  private tilted: View3D | null = null;

  public constructor(
    canvas: CanvasLike,
    store: MapStore,
    createPath: PathFactory,
    createCanvas: CanvasFactory = documentCanvas,
  ) {
    const ctx = canvas.getContext("2d");
    if (ctx === null) throw new Error("no 2D context");
    this.canvas = canvas;
    this.ctx = ctx;
    this.store = store;
    this.shapes = new ShapeCache(createPath);
    this.createCanvas = createCanvas;
  }

  public get hasPalette(): boolean {
    return this.palette !== undefined;
  }

  /** Whether the last frame ran out of its `lightBudget`: draw again for the rest. */
  public get unfinished(): boolean {
    return !this.lightsWhole;
  }

  /** Let go of the painted lights, which take some 65 MB. */
  public dropLights(): void {
    this.lights = undefined;
    this.lightsWhole = true;
  }

  public setPalette(palette: Palette): void {
    this.palette = palette;
  }

  /** The canvas size in CSS pixels. */
  public get size(): Size {
    return { width: this.width, height: this.height };
  }

  /** `maxPixels` caps the backing store's width; the 3D drape asks for more. */
  public resize(width: number, height: number, devicePixelRatio: number, maxPixels = 2400): void {
    // Cap the backing store: a 1600 px wide card at DPR 3 would be 14 MP to
    // fill on every frame of a pinch.
    const dpr = Math.min(devicePixelRatio || 1, 2, maxPixels / Math.max(width, 1));
    this.width = width;
    this.height = height;
    this.dpr = dpr;
    this.canvas.width = Math.max(1, Math.round(width * dpr));
    this.canvas.height = Math.max(1, Math.round(height * dpr));
  }

  public draw(state: RenderState): void {
    const { ctx, store, palette, dpr } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.cities = [];
    this.tilted = null;
    const overview = store.overview;
    if (palette === undefined || overview === undefined || this.width === 0) return;

    const { camera, layers } = state;
    const size = this.size;
    const scale = camera.k;
    const fine = useFineBorders(store, layers, scale);
    const dc: DrawContext = {
      ctx,
      store,
      palette,
      shapes: this.shapes,
      camera,
      size,
      scale,
      box: visibleBox(camera, size),
      fine,
    };
    const on = (id: LayerId, minScale: number): boolean => layers.has(id) && scale >= minScale;
    // The picture laid over the tilted map stays clear abroad: the relief
    // shows only where it has colour.
    const sea = state.fillsOnly === true ? undefined : palette.sea;
    const grid = state.fillsOnly === true ? undefined : palette.grid;
    if (sea !== undefined) {
      ctx.fillStyle = sea.deep;
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    // From here on the context is in map units.
    ctx.setTransform(
      dpr * scale,
      0,
      0,
      dpr * scale,
      dpr * (size.width / 2 - camera.x * scale),
      dpr * (size.height / 2 - camera.y * scale),
    );

    const country =
      fine && store.detail !== undefined
        ? this.shapes.get("country:fine", (path) =>
            traceRings(path, (store.detail as NonNullable<typeof store.detail>).country),
          )
        : this.shapes.get("country:coarse", (path) => traceRings(path, overview.country));
    if (sea !== undefined) this.shallows(sea, scale);
    ctx.fillStyle = palette.land;
    ctx.fill(country, "evenodd");

    // The terrain is carried a little past the border so it meets it
    // cleanly; the country's own shape cuts it off.
    ctx.save();
    ctx.clip(country, "evenodd");
    // The slopes are shaded over the ground and the ice, under the water. Not
    // into the picture for the tilted map, which is lit there.
    const shaded = state.fillsOnly !== true && layers.has("terrain");
    for (const layer of LAYERS) {
      if (layer.id === "lakes" && shaded) this.shadeSlopes(palette, scale);
      if (layer.clipped && on(layer.id, layer.minScale)) layer.draw(dc);
    }
    if (palette.lights !== undefined && (state.lights ?? layers.has("cities")))
      this.lightTowns(palette.lights, dc.box, scale, state.lightBudget);
    else this.dropLights();
    ctx.restore();

    if (state.fillsOnly !== true) {
      for (const layer of LAYERS) {
        if (!layer.clipped && on(layer.id, layer.minScale)) layer.draw(dc);
      }
      // The national border is not a layer: without it there is no map.
      drawBorders(dc, 0);
    }

    if (state.selection !== null) this.highlight(dc, state.selection, state.fillsOnly !== true);

    // The grid, the names and the towns are drawn in screen pixels.
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (grid !== undefined) drawGrid(ctx, camera, size, dc.box, grid);
    this.cities = drawLabels({
      ctx,
      store,
      palette,
      camera,
      size,
      box: dc.box,
      layers,
      showLabels: state.showLabels,
      selection: state.selection,
      ...(grid === undefined ? {} : { bounds: rulerInset(size) }),
    });
    this.ringSelected(state.selection, palette);
    if (grid !== undefined) drawRuler(ctx, camera, size, dc.box, grid, palette.font);
    // On top of everything: it is the one mark that is about you.
    if (state.here !== null) drawPin(ctx, ...toScreen(camera, size, ...state.here), palette);
  }

  /**
   * The bands along the border (a theme's `shelf`): the outline stroked ever
   * narrower and ever stronger, widest first. The land is filled over their inner
   * half afterwards. Always the generalised outline: under a soft band the
   * fine one would only cost time. The context is in map units.
   */
  private shallows(sea: Sea, scale: number): void {
    const { ctx, store } = this;
    const overview = store.overview;
    if (overview === undefined) return;
    const coast = this.shapes.get("country:coarse", (path) => traceRings(path, overview.country));
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    for (const band of sea.shelf) {
      ctx.strokeStyle = band.colour;
      ctx.lineWidth = Math.min(band.reach * 2, SHELF_MOST / scale);
      ctx.stroke(coast);
    }
  }

  /** Light the towns. The context is in map units. */
  private lightTowns(lights: Lights, box: Box, scale: number, budget?: number): void {
    const grid = this.store.lights;
    if (grid === undefined) return;
    if (this.lights?.grid !== grid || this.lights.lights !== lights) {
      this.lights = new LightTiles(grid, lights, this.createCanvas);
    }
    this.lightsWhole = this.lights.draw(this.ctx, box, scale * this.dpr, budget);
  }

  /** Lay the hill shading over the terrain, once the relief is there. The
   *  context is in map units, and a cell of the relief is one of them. */
  private shadeSlopes(palette: Palette, scale: number): void {
    const relief = this.store.relief;
    const strength = palette.hillshade;
    if (strength === undefined || relief === undefined) return;
    if (this.shading?.relief !== relief || this.shading.palette !== palette) {
      const image = this.createCanvas(relief.columns, relief.rows);
      const ctx = image.getContext("2d");
      if (ctx === null) return;
      const pixels = ctx.createImageData(relief.columns, relief.rows);
      pixels.data.set(shadePixels(relief, strength, palette.shadow));
      ctx.putImageData(pixels, 0, 0);
      this.shading = { relief, palette, image };
    }
    const { ctx } = this;
    // Close up a cell is many pixels wide and its shadow a soft blot, so the
    // shading steps back to half.
    ctx.globalAlpha = Math.min(1, Math.max(0.5, Math.sqrt(SHADE_FULL / scale)));
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(this.shading.image, 0, 0);
    ctx.globalAlpha = 1;
  }

  /** Ring a selected town or summit, where the label pass drew it. */
  private ringSelected(selection: Feature | null, palette: Palette): void {
    if (selection?.kind !== "city" && selection?.kind !== "peak") return;
    const { ctx } = this;
    const drawn = this.cities.find(
      (entry) => entry.kind === selection.kind && entry.row === selection.row,
    );
    if (drawn === undefined) return;
    ctx.beginPath();
    ctx.arc(drawn.x, drawn.y, drawn.radius + 4.5, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = palette.accent;
    ctx.stroke();
  }

  /**
   * The canvas over the tilted map: only the names, the towns and the pin,
   * upright in screen pixels, each placed where its ground point is seen.
   * The map itself is the WebGL canvas underneath.
   */
  public drawTilted(state: RenderState, view: View3D): void {
    const { ctx, store, palette, dpr } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.cities = [];
    this.tilted = view;
    if (palette === undefined || store.overview === undefined || this.width === 0) return;
    const relief = store.relief;
    const project = (x: number, y: number): [number, number] | null =>
      view.projectGround(relief, x, y);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.cities = drawLabels({
      ctx,
      store,
      palette,
      camera: state.camera,
      size: this.size,
      box: [0, 0, MAP_WIDTH, MAP_HEIGHT],
      layers: state.layers,
      showLabels: state.showLabels,
      selection: state.selection,
      project,
    });
    this.ringSelected(state.selection, palette);
    if (state.here !== null) {
      const tip = project(...state.here);
      if (tip !== null) drawPin(ctx, tip[0], tip[1], palette);
    }
  }

  /** Mark the selected area or river. A selected town is ringed with the labels. */
  private highlight(dc: DrawContext, selection: Feature, strokes: boolean): void {
    const { ctx, store, palette, scale } = dc;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if (selection.kind === "road") {
      if (!strokes) return;
      const route = roadLines(store, selection.ref);
      if (route === undefined) return;
      const path = this.shapes.get(`selected:road:${selection.ref}`, (target) =>
        traceLines(target, route.lines, route.which),
      );
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = grown(3.2, scale) / scale;
      ctx.stroke(path);
      return;
    }
    if (selection.kind === "river") {
      if (!strokes) return;
      const river = riverLines(store, scale, selection.name);
      if (river === undefined) return;
      const path = this.shapes.get(
        `selected:river:${selection.name}:${scale >= 2 ? "detail" : "overview"}:${river.which.length}`,
        (target) => traceLines(target, river.lines, river.which),
      );
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = grown(2.6, scale) / scale;
      ctx.stroke(path);
      return;
    }
    const rings = this.ringsOf(selection, dc.fine);
    if (rings === undefined) return;
    const path = this.shapes.get(
      `selected:${selection.kind}:${selection.row}:${rings.set}`,
      (target) => traceRings(target, rings.rings()),
    );
    ctx.fillStyle = palette.accentFill;
    ctx.fill(path, "evenodd");
    if (!strokes) return;
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2 / scale;
    ctx.stroke(path);
  }

  /** The outline of an area, on the borders that are being drawn. */
  private ringsOf(
    selection: Feature,
    fine: boolean,
  ): { set: string; rings: () => Float32Array[] } | undefined {
    const { store } = this;
    if (selection.kind === "province") {
      const index =
        fine && store.detail !== undefined ? store.detail.provinceIndex : store.overview?.index;
      if (index === undefined) return undefined;
      return { set: fine ? "fine" : "coarse", rings: () => index.rings(selection.row) };
    }
    if (selection.kind === "district" && store.detail !== undefined) {
      const index = store.detail.districtIndex;
      return { set: "fine", rings: () => index.rings(selection.row) };
    }
    if (selection.kind === "municipality") {
      const index = store.municipalityIndex;
      if (index === undefined) return undefined;
      return { set: "fine", rings: () => index.rings(selection.row) };
    }
    return undefined;
  }

  /**
   * What is at a pixel of the last frame: a town, a river, or the smallest
   * area whose layer is on. Null for abroad, or when nothing there can be
   * told apart yet.
   */
  public hit(state: RenderState, px: number, py: number): Feature | null {
    const { store } = this;
    const { camera, layers } = state;
    const scale = camera.k;
    let nearest: DrawnCity | undefined;
    let distance = Infinity;
    for (const city of this.cities) {
      const inLabel =
        city.label !== null &&
        px >= city.label.x &&
        px <= city.label.x + city.label.w &&
        py >= city.label.y &&
        py <= city.label.y + city.label.h;
      const away = inLabel ? 0 : Math.hypot(px - city.x, py - city.y);
      if (away <= Math.max(CITY_REACH, city.radius + 8) && away < distance) {
        distance = away;
        nearest = city;
      }
    }
    if (nearest !== undefined) return { kind: nearest.kind, row: nearest.row };

    let x: number;
    let y: number;
    if (this.tilted !== null) {
      const picked = this.tilted.pick(px, py, store.relief);
      if (picked === null) return null;
      [x, y] = picked;
    } else {
      [x, y] = toMap(camera, this.size, px, py);
    }
    const road = roadNear(store, layers, x, y, RIVER_REACH / scale);
    if (road !== undefined) return { kind: "road", ref: road };
    if (layers.has("rivers")) {
      const river = riverNear(store, scale, x, y, RIVER_REACH / scale);
      if (river !== undefined) return { kind: "river", name: river.name, order: river.order };
    }
    const municipal = store.municipalityIndex;
    const municipalities = LAYERS.find((layer) => layer.id === "municipalities");
    if (
      layers.has("municipalities") &&
      municipal !== undefined &&
      scale >= (municipalities?.minScale ?? 0)
    ) {
      const row = municipal.locate(x, y);
      if (row >= 0) return { kind: "municipality", row };
    }
    if (layers.has("districts") && store.detail !== undefined) {
      const row = store.detail.districtIndex.locate(x, y);
      if (row >= 0) return { kind: "district", row };
    }
    if (layers.has("provinces")) {
      const fine = useFineBorders(store, layers, scale);
      const index =
        fine && store.detail !== undefined ? store.detail.provinceIndex : store.overview?.index;
      const row = index?.locate(x, y) ?? -1;
      if (row >= 0) return { kind: "province", row };
    }
    return null;
  }

  /** The part of the map that shows a feature whole, for "zoom here". */
  public boxOf(feature: Feature): Box | undefined {
    const { store } = this;
    switch (feature.kind) {
      case "province":
        return (store.detail?.provinceIndex ?? store.overview?.index)?.box(feature.row);
      case "district":
        return store.detail?.districtIndex.box(feature.row);
      case "municipality":
        return store.municipalityIndex?.box(feature.row);
      case "city": {
        const places = store.places;
        if (places === undefined) return undefined;
        const x = places.at[feature.row * 2] as number;
        const y = places.at[feature.row * 2 + 1] as number;
        return [
          x - CITY_SURROUNDINGS,
          y - CITY_SURROUNDINGS,
          x + CITY_SURROUNDINGS,
          y + CITY_SURROUNDINGS,
        ];
      }
      case "peak": {
        const peaks = store.peaks;
        if (peaks === undefined) return undefined;
        const x = peaks.at[feature.row * 2] as number;
        const y = peaks.at[feature.row * 2 + 1] as number;
        return [
          x - CITY_SURROUNDINGS,
          y - CITY_SURROUNDINGS,
          x + CITY_SURROUNDINGS,
          y + CITY_SURROUNDINGS,
        ];
      }
      case "river":
        return riverBox(store, feature.name);
      case "road":
        return roadBox(store, feature.ref);
    }
  }
}
