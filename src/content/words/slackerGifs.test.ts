/// <reference types="node" />
import { test } from "node:test";
import { strict as assert } from "node:assert";
import gifs from "./slackerGifs.json";

test("all 70 GIFs across the complete channel feed are present exactly once", () => {
  assert.equal(gifs.length, 70);
  assert.equal(new Set(gifs.map((gif) => gif.id)).size, 70);
});

test("GIFs reverse the retrieved newest-first channel order", () => {
  assert.equal(gifs[0]?.id, "iFmxJXV6ZghTh6tshI");
  assert.equal(gifs[10]?.id, "j5nLG5ZTChFwGsmGnV");
  assert.equal(gifs[69]?.id, "hX6UTr4GALucmRR38D");
});

test("the ten GIFs omitted by the initial page retrieval are included", () => {
  const ids = new Set(gifs.map((gif) => gif.id));
  for (const id of ["LMcZPDaoN6ibPZjzhp", "Qxl94QfpCzjvXSbc0r", "RK4bfHNSimfIbPALU8", "Q7ceE20K8qx7lu7T7w", "Rh5lOIU3XEqzd2UiTu", "SYjEgKjiR9G2Z3X2ol", "mCsFx9SFWzhq1K07uD", "h6aq5rVewAJPl6SL4z", "JnAqFgTk5AcxbfhtPL", "iFmxJXV6ZghTh6tshI"]) {
    assert.ok(ids.has(id), `Missing channel GIF: ${id}`);
  }
});

test("copy links use the full-quality GIF rather than webpage or display media", () => {
  for (const gif of gifs) {
    assert.equal(new URL(gif.gifUrl).pathname, `/media/${gif.id}/giphy.gif`);
    assert.match(new URL(gif.gifUrl).hostname, /^media\d\.giphy\.com$/);
    assert.ok(gif.width > 0 && gif.height > 0);
  }
});

test("display assets use verified original resolution, not downsized previews", () => {
  for (const gif of gifs) {
    assert.equal(new URL(gif.displayUrl).pathname, `/media/${gif.id}/giphy.gif`);
    assert.equal(gif.width, 480);
    assert.equal(gif.height, 308);
  }
});