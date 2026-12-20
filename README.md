# hive-demo

A demo repo with made-up code, for trying out hive's spaces. Nothing here is real.

`just test` runs the tests.

## Marketing site

The site's files are in `site/`: plain HTML and CSS, with no build step. Links inside it are best kept relative, so the site works wherever it is served.

The `Pages` workflow (`.github/workflows/pages.yml`) deploys `site/` to GitHub Pages on each push to `main` that changes it. It is served at https://hive.johngaynor.dev/, at the domain's root.

Once, in the repo's settings, Pages' source must be set to "GitHub Actions"; until then the deploy fails.

The custom domain `hive.johngaynor.dev` and "Enforce HTTPS" are set in the repo's Pages settings on GitHub, not in a file in the repo. The domain's DNS record in Cloudflare is a CNAME to `johngaynor.github.io`, and it must stay "DNS only" (not proxied): GitHub can only issue and renew its HTTPS certificate for the domain while it is.

## Design

- [Design system](https://claude.ai/artifact/2ro6X4Grh8Vw84bpP2wKxH): the colors, type, spacing and components that the site follows.
- [Prototypes doc](https://claude.ai/artifact/C3jXJUGUkDYPq69LJB4PwS): the screens that the site's pages are taken from.

`hive.yaml` (under `design`) is where hive reads these links from, so keep the two places the same.
