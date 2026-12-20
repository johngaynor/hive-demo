# hive-demo

A demo repo with made-up code, for trying out hive's spaces. Nothing here is real.

`just test` runs the tests.

## Marketing site

The site's files are in `site/`: plain HTML and CSS, with no build step. Links inside it must be relative, since it is served under `/hive-demo/`.

The `Pages` workflow (`.github/workflows/pages.yml`) deploys `site/` to GitHub Pages on each push to `main` that changes it. It is served at https://johngaynor.github.io/hive-demo/.

Once, in the repo's settings, Pages' source must be set to "GitHub Actions"; until then the deploy fails.
