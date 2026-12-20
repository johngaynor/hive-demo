// What the docs build needs besides Eleventy: pure functions, so they are tested without it.

// The sidebar's groups, in the order they show. A page names its group in its front matter.
export const GROUPS = ["Get started", "Using hive", "Reference"];

export function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// The path from a page's address to another address of the site, so links stay relative.
// from: "/docs/install/", to: "style.css" or "/docs/install/".
export function relativeUrl(from, to) {
  const depth = from.split("/").filter(Boolean).length;
  return "../".repeat(depth) + to.replace(/^\//, "") || "./";
}

// A terminal code block: its "Terminal" caption, a Copy button that only a script shows, and the
// commands, each with its `$ ` prompt kept apart so that Copy can leave it out.
export function renderTerminal(code) {
  const lines = code.replace(/\n$/, "").split("\n").map((line) =>
    line.startsWith("$ ")
      ? `<span class="prompt" aria-hidden="true">$ </span>${escapeHtml(line.slice(2))}`
      : escapeHtml(line),
  );
  return (
    '<figure class="terminal">\n' +
    '<figcaption><span class="ui-xs terminal-name">Terminal</span>' +
    '<button class="hive-button hive-button-sm ui-xs" type="button" data-copy hidden>Copy</button></figcaption>\n' +
    `<pre class="mono-sm"><code>${lines.join("\n")}</code></pre>\n` +
    "</figure>\n"
  );
}

// Gives each h2 and h3 of a markdown-it token list an id from its text, the same text twice getting -2, -3.
export function addHeadingIds(tokens) {
  const used = new Set();
  tokens.forEach((token, i) => {
    if (token.type !== "heading_open" || !["h2", "h3"].includes(token.tag)) return;
    const text = tokens[i + 1].children.map((child) => child.content).join("");
    const base = slugify(text) || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    token.attrSet("id", id);
  });
}

// "On this page": the page's own h2 headings, from its rendered HTML.
export function buildToc(html) {
  return [...html.matchAll(/<h2 id="([^"]+)"[^>]*>(.*?)<\/h2>/gs)].map(([, id, text]) => ({
    id,
    html: text.replace(/<[^>]+>/g, ""),
  }));
}

// The sidebar and the previous/next links, from the pages that exist: each is
// { url, title, group, order, mono }. A group with no page is left out.
export function buildNav(pages, currentUrl) {
  for (const page of pages) {
    if (!GROUPS.includes(page.group)) {
      throw new Error(`Docs page "${page.title}" has group "${page.group}", which is not one of: ${GROUPS.join(", ")}`);
    }
  }
  const sorted = [...pages].sort(
    (a, b) =>
      GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) ||
      (a.order ?? 0) - (b.order ?? 0) ||
      a.title.localeCompare(b.title),
  );
  const groups = GROUPS.map((name) => ({
    name,
    pages: sorted.filter((page) => page.group === name).map((page) => ({ ...page, current: page.url === currentUrl })),
  })).filter((group) => group.pages.length > 0);
  const at = sorted.findIndex((page) => page.url === currentUrl);
  return {
    groups,
    previous: at > 0 ? sorted[at - 1] : null,
    next: at >= 0 && at < sorted.length - 1 ? sorted[at + 1] : null,
  };
}
