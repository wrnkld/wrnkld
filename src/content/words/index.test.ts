/// <reference types="node" />
import { test } from "node:test";
import { strict as assert } from "node:assert";
import { WORDS } from "./index";

test("Part 4 is dated March 2026", () => {
  assert.equal(WORDS.find((essay) => essay.slug === "claude")?.date, "Mar 2026");
});

test("Slacker is dated December 2026", () => {
  assert.equal(WORDS.find((essay) => essay.slug === "slacker")?.date, "Dec 2026");
});

test("Slacker sits between Brightblack and Part 4", () => {
  const index = WORDS.findIndex((essay) => essay.slug === "slacker");
  assert.ok(index > 0);
  assert.equal(WORDS[index - 1]?.slug, "brightblack");
  assert.equal(WORDS[index + 1]?.slug, "claude");
});