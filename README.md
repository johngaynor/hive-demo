# hive-demo

A demo repo with made-up code, for trying out hive's spaces. Nothing here is real.

`just test` runs the tests.

## Marketing site

The site's files are in `site/`. The home page (`index.html`) and its CSS are plain files, copied as they are; the docs are built from Markdown by [Eleventy](https://www.11ty.dev/) (`eleventy.config.js`), into `_site/`. Links inside the site are best kept relative, so it works wherever it is served.

To build it locally, run `npm install` once and then `npm run build`; open `_site/index.html`. `just test` needs none of this.

### Docs

Each docs page is a Markdown file in `site/docs/`, served at `/docs/<file name>/`. To add one, add `site/docs/<name>.md` that starts with:

```
---
title: The page's title
group: Get started
order: 2
description: One sentence that opens the page.
---
```

`group` is one of "Get started", "Using hive" or "Reference"; `order` is the page's place in its group. The sidebar and the previous/next links are built from the pages that exist, and "On this page" from the page's `##` headings, so nothing else needs editing. Add `mono: true` to set the title in mono in the sidebar.

In the Markdown, a fenced block marked `terminal` gets the "Terminal" caption and a Copy button, which copies its commands without the `$ ` prompts that start their lines. `{% callout "note" %}text{% endcallout %}` and `{% callout "waits" %}…{% endcallout %}` make the "Note" and "Waits for you" callouts. `site/docs/install.md` shows them all. The page's layout is `site/_includes/docs.njk`, its styles `site/docs.css` and the Copy button's script `site/docs.js`.

The `Pages` workflow (`.github/workflows/pages.yml`) builds the site and deploys `_site/` to GitHub Pages on each push to `main` that changes it. It is served at https://hive.johngaynor.dev/, at the domain's root.

Once, in the repo's settings, Pages' source must be set to "GitHub Actions"; until then the deploy fails.

The custom domain `hive.johngaynor.dev` and "Enforce HTTPS" are set in the repo's Pages settings on GitHub, not in a file in the repo. The domain's DNS record in Cloudflare is a CNAME to `johngaynor.github.io`, and it must stay "DNS only" (not proxied): GitHub can only issue and renew its HTTPS certificate for the domain while it is.

## Design

- [Design system](https://claude.ai/artifact/2ro6X4Grh8Vw84bpP2wKxH): the colors, type, spacing and components that the site follows.
- [Prototypes doc](https://claude.ai/artifact/C3jXJUGUkDYPq69LJB4PwS): the screens that the site's pages are taken from.

`hive.yaml` (under `design`) is where hive reads these links from, so keep the two places the same.
