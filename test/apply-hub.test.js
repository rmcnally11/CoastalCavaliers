"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

function read(name) {
  return fs.readFileSync(path.join(root, name), "utf8");
}

test("apply hub tabs expose tab roles and labelled choice groups", () => {
  const html = read("apply.html");
  assert.match(html, /role="tablist"/);
  assert.match(html, /id="hub-tab-maker"[^>]*role="tab"[^>]*aria-selected="true"/);
  assert.match(html, /id="hub-tab-marina"[^>]*role="tab"[^>]*aria-selected="false"/);
  assert.match(html, /id="hub-pane-maker"[^>]*role="tabpanel"/);
  assert.match(html, /id="m_tier"[^>]*aria-labelledby="m_tier_label"/);
  assert.match(html, /id="r_drop"[^>]*aria-labelledby="r_drop_label"/);
  assert.match(html, /id="w_plan"[^>]*aria-labelledby="w_plan_label"/);
  assert.doesNotMatch(html, /<label>Which are you\?<\/label>/);
  assert.doesNotMatch(html, /<label>Which plan\?<\/label>/);
  assert.doesNotMatch(html, /<label id="r_drop_label">Drop point<\/label>/);
});

test("choice-group captions are not orphan labels", () => {
  const pages = [
    ["index.html", "w_plan_label"],
    ["waitlist.html", "w_plan_label"],
    ["makers.html", "m_tier_label"],
    ["makers.html", "m_aisles_label"],
    ["marinas.html", "r_drop_label"],
    ["apply.html", "m_tier_label"],
  ];
  for (const [file, id] of pages) {
    const html = read(file);
    assert.match(html, new RegExp('class="field-label" id="' + id + '"'));
    assert.doesNotMatch(html, new RegExp('<label id="' + id + '"'));
  }
});

test("club pages request the current site.js stamp", () => {
  const pages = [
    "index.html",
    "waitlist.html",
    "makers.html",
    "marinas.html",
    "apply.html",
    "chest.html",
    "sport.html",
    "privacy.html",
    "404.html",
    "makers/portal/index.html",
    "fuel/index.html",
  ];
  for (const file of pages) {
    const html = read(file);
    assert.match(html, /site\.js\?v=20261220a/, file);
    assert.doesNotMatch(html, /site\.js\?v=20261101a/, file);
  }
});
