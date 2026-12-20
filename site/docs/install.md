---
title: Install hive
group: Get started
order: 2
description: Hive runs on one Mac. It needs Node, a Claude Code sign-in or an Anthropic API key, and Linear or GitHub Issues for its cards.
---

## Before you start

- Node 24 or newer.
- Claude Code, signed in, or an Anthropic API key.
- A repo whose work is in Linear or GitHub Issues.

## Install

There is nothing to build. Clone the repo and install its packages.

```terminal
$ git clone [REPO URL] hive
$ cd hive
$ npm install --ignore-scripts
```

After that it runs as `node src/cli.ts`, written `hive` in these pages.

{% callout "note" %}
Using an API key rather than your sign-in? Put it in the keychain item `hive-anthropic`, or `hive-anthropic/<name>` to keep more than one.
{% endcallout %}

## Start the watch

The watch follows your cards and their pull requests. Start it, and leave it running.

```terminal
$ hive watch
```

## Your first card

Write a card in Linear or GitHub Issues and move it to Todo. Hive gives it its own worktree and branch, runs it through plan, build, review and pr, and closes the issue once the pull request has merged.

{% callout "waits" %}
Agents can't merge. With automerge on, a pull request that touches the tests, the agents' instructions or their permissions still waits for a person.
{% endcallout %}
