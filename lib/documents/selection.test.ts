import assert from "node:assert/strict";
import test from "node:test";
import { validateLocalFile } from "./selection.ts";

test("local file selection accepts the stated types and rejects the rest", () => {
  assert.equal(validateLocalFile({ name: "boq.xlsx", size: 1200 }).ok, true);
  assert.equal(validateLocalFile({ name: "photo.JPEG", size: 20 }).ok, true);
  assert.equal(validateLocalFile({ name: "notes.docx", size: 20 }).ok, false);
  assert.equal(validateLocalFile({ name: "large.pdf", size: 21 * 1024 * 1024 }).ok, false);
  assert.equal(validateLocalFile({ name: "empty-name.pdf", size: 10 }).ok, true);
});
