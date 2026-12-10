/// <reference types="node" />
import { test } from "node:test";
import { strict as assert } from "node:assert";
import gifs from "./slackerGifs.json";

test("all 60 channel GIFs are present exactly once", () => {
  assert.equal(gifs.length, 60);
  assert.equal(new Set(gifs.map((gif) => gif.id)).size, 60);
});

test("GIFs reverse the retrieved newest-first channel order", () => {
  assert.equal(gifs[0]?.id, "j5nLG5ZTChFwGsmGnV");
  assert.equal(gifs[59]?.id, "hX6UTr4GALucmRR38D");
});

test("copy links use the full-quality GIF rather than webpage or display media", () => {
  for (const gif of gifs) {
    assert.equal(new URL(gif.gifUrl).pathname, `/media/${gif.id}/giphy.gif`);
    assert.match(new URL(gif.gifUrl).hostname, /^media\d\.giphy\.com$/);
    assert.notEqual(gif.gifUrl, gif.displayUrl);
    assert.ok(gif.width > 0 && gif.height > 0);
  }
});