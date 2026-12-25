import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("line is 1-160 characters", () => {
  assert.ok(LINE.length >= 1, "line must not be empty");
  assert.ok(LINE.length <= 160, `line is ${LINE.length} chars, max 160`);
});

test("line is a single line", () => {
  assert.ok(!LINE.includes("\n"), "line must not contain a newline");
  assert.ok(!LINE.includes("\r"), "line must not contain a carriage return");
});

test("line mentions the mince pie", () => {
  assert.match(LINE, /mince pie/i);
});

test("line has robot and Christmas theme", () => {
  assert.match(LINE, /sensor|robot/i);
  assert.match(LINE, /Santa|Christmas/i);
});
