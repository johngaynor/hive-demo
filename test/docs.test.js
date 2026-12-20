import assert from "node:assert/strict";
import { test } from "node:test";
import { addHeadingIds, buildNav, buildToc, relativeUrl, renderTerminal, slugify } from "../src/docs.js";

test("a link between two addresses of the site stays relative", () => {
  assert.equal(relativeUrl("/docs/install/", "style.css"), "../../style.css");
  assert.equal(relativeUrl("/docs/install/", "/docs/install/"), "../../docs/install/");
  assert.equal(relativeUrl("/docs/install/", ""), "../../");
  assert.equal(relativeUrl("/", "docs/install/"), "docs/install/");
  assert.equal(relativeUrl("/", ""), "./");
});

test("a terminal block keeps its prompts apart and escapes its commands", () => {
  const html = renderTerminal("$ git clone [REPO URL] hive\n$ echo <b>\n");
  assert.match(html, /Terminal<\/span>/);
  assert.match(html, /<span class="prompt" aria-hidden="true">\$ <\/span>git clone \[REPO URL\] hive\n/);
  assert.match(html, /echo &lt;b&gt;<\/code>/);
  assert.match(html, /data-copy hidden>Copy<\/button>/);
});

test("headings get ids, the same heading twice getting a number", () => {
  const heading = (tag, content) => [
    { type: "heading_open", tag, attrSet(name, value) { this[name] = value; } },
    { type: "inline", children: [{ content }] },
  ];
  const tokens = [...heading("h2", "Start the watch"), ...heading("h2", "Start the watch"), ...heading("h1", "Title")];
  addHeadingIds(tokens);
  assert.equal(tokens[0].id, "start-the-watch");
  assert.equal(tokens[2].id, "start-the-watch-2");
  assert.equal(tokens[4].id, undefined);
  assert.equal(slugify("Your `first` card!"), "your-first-card");
});

test("on this page lists the h2 headings of the rendered page", () => {
  const html = '<h2 id="before">Before you start</h2><p>x</p><h3 id="deep">Deep</h3><h2 id="a-b">A <code>b</code></h2>';
  assert.deepEqual(buildToc(html), [
    { id: "before", html: "Before you start" },
    { id: "a-b", html: "A b" },
  ]);
});

const page = (title, group, order, url = `/docs/${title}/`) => ({ title, group, order, url });

test("with one page there is one sidebar link and no previous or next", () => {
  const nav = buildNav([page("install", "Get started", 2)], "/docs/install/");
  assert.equal(nav.groups.length, 1);
  assert.equal(nav.groups[0].name, "Get started");
  assert.equal(nav.groups[0].pages.length, 1);
  assert.equal(nav.groups[0].pages[0].current, true);
  assert.equal(nav.previous, null);
  assert.equal(nav.next, null);
});

test("the sidebar follows the groups and the order, and previous and next cross groups", () => {
  const pages = [
    page("cli", "Reference", 2),
    page("spaces", "Using hive", 1),
    page("install", "Get started", 2),
    page("overview", "Get started", 1),
  ];
  const nav = buildNav(pages, "/docs/install/");
  assert.deepEqual(nav.groups.map((group) => group.name), ["Get started", "Using hive", "Reference"]);
  assert.deepEqual(nav.groups[0].pages.map((p) => p.title), ["overview", "install"]);
  assert.equal(nav.previous.title, "overview");
  assert.equal(nav.next.title, "spaces");
});

test("a page in a group that does not exist is an error", () => {
  assert.throws(() => buildNav([page("x", "Elsewhere", 1)], "/docs/x/"), /Elsewhere/);
});
