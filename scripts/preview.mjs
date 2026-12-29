#!/usr/bin/env node
// Draws the map to image files with the card's own renderer.
//
//   node scripts/preview.mjs            every scene below, as PNG, into .cache/preview/
//   node scripts/preview.mjs --readme   also writes the README images, screenshots/preview*.webp
//
// There is no browser in this: the renderer only needs a 2D context and a
// Path2D, and @napi-rs/canvas (a dev dependency) has both. So the look of a
// change to the drawing code or to the data can be checked from the command
// line, in the light and the dark theme, before it goes anywhere near Home
// Assistant. The colours are Home Assistant's default themes run through
// the card's own palette; a custom theme will differ.
//
// Needs Node 24 or newer (it imports the card's TypeScript directly) and the
// data chunks in dist/ (`npm run build:data`).

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { Path2D, createCanvas } from "@napi-rs/canvas";

import { CHUNK_IDS, chunkFile } from "../src/data/format.ts";
import { MapStore } from "../src/layers/store.ts";
import { clampCamera, fitBox, fitScale, homeCamera } from "../src/map/camera.ts";
import { DARK_THEME, LIGHT_THEME } from "../src/map/palette.ts";
import { project } from "../src/map/projection.ts";
import { MapRenderer } from "../src/map/renderer.ts";
import { paletteFor } from "../src/map/themes.ts";

const root = new URL("../", import.meta.url);
const OUT = new URL(".cache/preview/", root);
const SCREENSHOTS = new URL("screenshots/", root);

const store = new MapStore();
for (const id of CHUNK_IDS) {
  const module = await import(new URL(`dist/${chunkFile(id)}`, root).href);
  store.add(module.default);
}

const everything = [
  "terrain",
  "lakes",
  "rivers",
  "municipalities",
  "districts",
  "provinces",
  "cities",
];
const standard = ["terrain", "lakes", "rivers", "provinces", "cities"];

/** The row of a municipality or a province by its official code. */
const municipality = (code) => store.detail.municipalities.ids.indexOf(code);
const province = (code) => store.overview.provinces.ids.indexOf(code);

/**
 * Each scene: canvas size in CSS pixels, theme, layers, and a camera given
 * either as a province to fit or as a centre (a municipality's label point)
 * with a zoom factor. `here` puts the "you are here" pin at a latitude and
 * longitude. `look` is the card's `theme` option; without it, the default.
 */
const scenes = [
  { name: "overview-phone", width: 400, height: 212, theme: LIGHT_THEME, layers: standard },
  { name: "overview", width: 760, height: 403, theme: LIGHT_THEME, layers: standard },
  { name: "overview-dark", width: 760, height: 403, theme: DARK_THEME, layers: standard },
  {
    name: "overview-districts",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts"],
  },
  {
    name: "province-tirol",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts"],
    fit: "AT-7",
  },
  {
    name: "province-wien",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: everything,
    fit: "AT-9",
  },
  {
    name: "municipalities-salzkammergut",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: everything,
    at: "40709",
    zoom: 9,
  },
  {
    name: "municipalities-dark",
    width: 760,
    height: 403,
    theme: DARK_THEME,
    layers: everything,
    at: "40709",
    zoom: 9,
  },
  {
    name: "deep-zoom",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: everything,
    at: "70101",
    zoom: 40,
  },
  {
    name: "selected",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts"],
    fit: "AT-6",
    select: "AT-6",
  },
  {
    name: "location",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    fit: "AT-4",
    here: [48.3069, 14.2858],
  },
  {
    name: "location-dark",
    width: 760,
    height: 403,
    theme: DARK_THEME,
    layers: standard,
    here: [47.0707, 15.4395],
  },
  { name: "peaks", width: 760, height: 403, theme: LIGHT_THEME, layers: [...standard, "peaks"] },
  {
    name: "peaks-tirol",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "peaks"],
    fit: "AT-7",
  },
  {
    name: "motorways",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "motorways"],
  },
  {
    name: "motorways-wien",
    width: 760,
    height: 403,
    theme: DARK_THEME,
    layers: [...standard, "motorways", "peaks"],
    fit: "AT-9",
  },
  {
    name: "roads",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "main_roads", "motorways"],
  },
  {
    name: "roads-murtal",
    width: 760,
    height: 403,
    theme: DARK_THEME,
    layers: [...standard, "main_roads", "motorways"],
    at: "62040",
    zoom: 7,
  },
  {
    name: "lakes-neusiedl",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    at: "10201",
    zoom: 8,
  },
  {
    name: "lakes-bodensee",
    width: 760,
    height: 403,
    theme: DARK_THEME,
    layers: standard,
    at: "80207",
    zoom: 10,
  },
  {
    name: "glaciers-oetztal",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "glaciers"],
    at: "70220",
    zoom: 6,
  },
  {
    name: "glaciers-dark",
    width: 760,
    height: 403,
    theme: DARK_THEME,
    layers: [...standard, "glaciers", "peaks"],
    fit: "AT-7",
  },
  {
    name: "glaciers-pasterze",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "glaciers"],
    at: "20610",
    zoom: 14,
  },
  {
    name: "lakes-kaernten",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    at: "20101",
    zoom: 6,
  },
  { name: "bare", width: 760, height: 403, theme: LIGHT_THEME, layers: [] },
  {
    name: "leonida",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    look: "leonida",
  },
  {
    name: "leonida-phone",
    width: 400,
    height: 212,
    theme: DARK_THEME,
    layers: standard,
    look: "leonida",
  },
  {
    name: "leonida-roads",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "glaciers", "main_roads", "motorways", "peaks"],
    look: "leonida",
  },
  {
    name: "leonida-tirol",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts", "glaciers", "motorways", "peaks"],
    fit: "AT-7",
    look: "leonida",
  },
  {
    name: "leonida-selected",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts"],
    fit: "AT-6",
    select: "AT-6",
    here: [47.0707, 15.4395],
    look: "leonida",
  },
  {
    name: "leonida-municipalities",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...everything, "main_roads", "motorways"],
    at: "40709",
    zoom: 9,
    look: "leonida",
  },
  {
    name: "leonida-bodensee",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    at: "80207",
    zoom: 10,
    look: "leonida",
  },
  {
    name: "schulatlas",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    look: "schulatlas",
  },
  {
    name: "schulatlas-phone",
    width: 400,
    height: 212,
    theme: DARK_THEME,
    layers: standard,
    look: "schulatlas",
  },
  {
    name: "schulatlas-roads",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "glaciers", "main_roads", "motorways", "peaks"],
    look: "schulatlas",
  },
  {
    name: "schulatlas-tirol",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts", "glaciers", "motorways", "peaks"],
    fit: "AT-7",
    look: "schulatlas",
  },
  {
    name: "schulatlas-selected",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts"],
    fit: "AT-6",
    select: "AT-6",
    here: [47.0707, 15.4395],
    look: "schulatlas",
  },
  {
    name: "schulatlas-municipalities",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...everything, "main_roads", "motorways"],
    at: "40709",
    zoom: 9,
    look: "schulatlas",
  },
  {
    name: "schulatlas-bodensee",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    at: "80207",
    zoom: 10,
    look: "schulatlas",
  },
  {
    name: "winter",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    look: "winter",
  },
  {
    name: "winter-phone",
    width: 400,
    height: 212,
    theme: DARK_THEME,
    layers: standard,
    look: "winter",
  },
  {
    name: "winter-roads",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "glaciers", "main_roads", "motorways", "peaks"],
    look: "winter",
  },
  {
    name: "winter-tirol",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts", "glaciers", "motorways", "peaks"],
    fit: "AT-7",
    look: "winter",
  },
  {
    name: "winter-selected",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts"],
    fit: "AT-6",
    select: "AT-6",
    here: [47.0707, 15.4395],
    look: "winter",
  },
  {
    name: "winter-municipalities",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...everything, "main_roads", "motorways"],
    at: "40709",
    zoom: 9,
    look: "winter",
  },
  {
    name: "winter-bodensee",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    at: "80207",
    zoom: 10,
    look: "winter",
  },
  {
    name: "night",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    look: "night",
  },
  {
    name: "night-phone",
    width: 400,
    height: 212,
    theme: DARK_THEME,
    layers: standard,
    look: "night",
  },
  {
    name: "night-roads",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "glaciers", "main_roads", "motorways", "peaks"],
    look: "night",
  },
  {
    name: "night-tirol",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts", "glaciers", "motorways", "peaks"],
    fit: "AT-7",
    look: "night",
  },
  {
    name: "night-selected",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "districts"],
    fit: "AT-6",
    select: "AT-6",
    here: [47.0707, 15.4395],
    look: "night",
  },
  {
    name: "night-municipalities",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...everything, "main_roads", "motorways"],
    at: "40709",
    zoom: 9,
    look: "night",
  },
  {
    name: "night-wien",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    at: "90001",
    zoom: 9,
    look: "night",
  },
  {
    name: "night-graz",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: [...standard, "motorways"],
    at: "60101",
    zoom: 28,
    look: "night",
  },
  {
    name: "night-bodensee",
    width: 760,
    height: 403,
    theme: LIGHT_THEME,
    layers: standard,
    at: "80207",
    zoom: 10,
    look: "night",
  },
];

function cameraFor(scene, size) {
  if (scene.fit !== undefined)
    return fitBox(store.overview.index.box(province(scene.fit)), size, 16);
  if (scene.at !== undefined) {
    const row = municipality(scene.at);
    const { at } = store.detail.municipalities;
    return clampCamera(
      { x: at[row * 2], y: at[row * 2 + 1], k: fitScale(size) * scene.zoom },
      size,
    );
  }
  return homeCamera(size);
}

function render(scene, pixelRatio) {
  const canvas = createCanvas(1, 1);
  const renderer = new MapRenderer(canvas, store, () => new Path2D(), createCanvas);
  renderer.resize(scene.width, scene.height, pixelRatio);
  const palette = paletteFor(scene.look ?? "default", scene.theme);
  renderer.setPalette(palette);
  // The card's own background, which the canvas in the card lets show through.
  const ctx = canvas.getContext("2d");
  renderer.draw({
    camera: cameraFor(scene, renderer.size),
    layers: new Set(scene.layers),
    showLabels: scene.labels ?? true,
    selection:
      scene.select === undefined ? null : { kind: "province", row: province(scene.select) },
    here: scene.here === undefined ? null : project(...scene.here),
  });
  if (scene.transparent) return canvas;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-over";
  ctx.fillStyle = `rgb(${scene.theme.background.join(",")})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

const only = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
mkdirSync(OUT, { recursive: true });
for (const scene of scenes) {
  if (only.length > 0 && !only.includes(scene.name)) continue;
  const started = performance.now();
  const canvas = render(scene, 2);
  const file = new URL(`${scene.name}.png`, OUT);
  writeFileSync(file, canvas.toBuffer("image/png"));
  console.log(
    `${fileURLToPath(file).replace(fileURLToPath(root), "")}  ${Math.round(performance.now() - started)} ms`,
  );
}

if (process.argv.includes("--readme")) {
  // Every layer that reads at country scale, on a transparent canvas so only
  // Austria shows: one image per theme, which the README swaps with the
  // reader's colour scheme.
  const readme = {
    width: 900,
    height: 477,
    transparent: true,
    layers: [...standard, "glaciers", "motorways", "peaks"],
  };
  mkdirSync(SCREENSHOTS, { recursive: true });
  for (const [file, theme, look] of [
    ["preview.webp", LIGHT_THEME],
    ["preview-dark.webp", DARK_THEME],
    ["preview-leonida.webp", LIGHT_THEME, "leonida"],
    ["preview-schulatlas.webp", LIGHT_THEME, "schulatlas"],
    ["preview-winter.webp", LIGHT_THEME, "winter"],
    ["preview-night.webp", LIGHT_THEME, "night"],
  ]) {
    const image = new URL(file, SCREENSHOTS);
    writeFileSync(image, render({ ...readme, theme, look }, 2).toBuffer("image/webp", 88));
    console.log(fileURLToPath(image).replace(fileURLToPath(root), ""));
  }
}
