import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { sections, navigation } from "../src/lib/handbook-sections.ts";
import { renderErrorPage } from "../src/lib/error-page.ts";

const routes = new URL("../src/routes/", import.meta.url);

test("navigation and overview share the same unique destinations", () => {
  assert.equal(navigation[0].to, "/");
  assert.deepEqual(navigation.slice(1).map(s => s.to), sections.map(s => s.to));
  assert.equal(new Set(navigation.map(s => s.to)).size, navigation.length);
  assert.ok(sections.every(s => s.title.trim() && s.desc.trim() && s.label.trim()));
});

test("every documented section corresponds to a real route", () => {
  const actual = readdirSync(routes).filter(n => n.endsWith(".tsx") && !n.startsWith("__"))
    .map(n => n === "index.tsx" ? "/" : "/" + n.slice(0, -4)).sort();
  assert.deepEqual(navigation.map(s => s.to).sort(), actual);
  for (const {to} of navigation) {
    const filename = to === "/" ? "index.tsx" : to.slice(1) + ".tsx";
    assert.ok(readFileSync(new URL(filename, routes), "utf8").includes(`createFileRoute("${to}")`), filename);
  }
});

test("the server error fallback has a safe recovery path", () => {
  const html = renderErrorPage();
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<h1>This page didn't load<\/h1>/);
  assert.match(html, /location\.reload\(\)/);
  assert.match(html, /href="\/"/);
});
