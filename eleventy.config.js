// Builds site/ into _site/: the docs pages from Markdown, everything else copied as it is.
import markdownIt from "markdown-it";
import { addHeadingIds, buildNav, buildToc, relativeUrl, renderTerminal } from "./src/docs.js";

const CALLOUTS = {
  note: { title: "Note", class: "callout" },
  waits: { title: "Waits for you", class: "callout callout-waits" },
};

export default function (eleventyConfig) {
  const md = markdownIt({ html: true });
  md.core.ruler.push("heading_ids", (state) => addHeadingIds(state.tokens));
  const fence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, i, ...rest) =>
    tokens[i].info.trim() === "terminal" ? renderTerminal(tokens[i].content) : fence(tokens, i, ...rest);
  eleventyConfig.setLibrary("md", md);

  // {% callout "note" %}text{% endcallout %}, or "waits" for the "Waits for you" one.
  eleventyConfig.addPairedShortcode("callout", (content, kind) => {
    const callout = CALLOUTS[kind];
    if (!callout) throw new Error(`Unknown callout "${kind}": use ${Object.keys(CALLOUTS).join(" or ")}`);
    return (
      `<aside class="${callout.class}">` +
      `<div class="ui-sm callout-title"><span class="hive-light"></span>${callout.title}</div>` +
      `<p class="body-sm">${md.renderInline(content.trim())}</p>` +
      "</aside>"
    );
  });

  eleventyConfig.addFilter("rel", (to, from) => relativeUrl(from, to));
  eleventyConfig.addFilter("docsToc", buildToc);
  eleventyConfig.addFilter("docsNav", (items, currentUrl) =>
    buildNav(
      items.map((item) => ({
        url: item.url,
        title: item.data.title,
        group: item.data.group,
        order: item.data.order,
        mono: item.data.mono,
      })),
      currentUrl,
    ),
  );

  eleventyConfig.addPassthroughCopy({
    "site/index.html": "index.html",
    "site/style.css": "style.css",
    "site/docs.css": "docs.css",
    "site/docs.js": "docs.js",
    "site/fonts": "fonts",
    "site/assets": "assets",
  });

  return {
    dir: { input: "site", output: "_site" },
    templateFormats: ["md"],
  };
}
