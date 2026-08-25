# dsh-cyberpunk-theme

**Cyberpunk Neon** — an optional theme bundle for the [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) web UI.

Dark electric-neon palette over deep-purple bases (`#0d0221` foundation, `#00f0ff` cyan, `#ff2a6d` magenta, `#05ffa1` mint, `#fcee0a` cyber-yellow), with theme-scoped typography: **Chakra Petch** for the interface, **Orbitron** for display headings, **Share Tech Mono** for code. Glassy translucent surfaces over a fixed neon haze, gradient scrollbars, cyan text selection.

---

## Install

```sh
dsh plugin --profile web add github:willianangelomn-spec/dsh-cyberpunk-theme
```

Then restart your `dsh web` session. That's it — the theme mounts on boot.

## Uninstall

```sh
dsh plugin --profile web remove @deepseek-ai/dsh-client-ui-theme-cyberpunk
```

Removing the bundle removes exactly its token layer, webfonts, and decoration: the stock themes, fonts, and scrollbars come back with no residue. Your stored light/dark/system preference is never written to.

## How it works

The bundle is a [Profile Bundle](https://github.com/deepseek-ai/deepseek-harness): a package whose manifest declares `"dsh": { "bundle": { "patch": "./cordis.patch.yml" } }`. `dsh plugin add` installs it into the profile and appends its patch layer; on the next boot the row activates and the browser half mounts:

- one `ThemeRuntime.overrideTokens` layer carrying the whole palette + typography (composes ABOVE whatever preference resolves — immune to boot races with the durable settings), and
- one detail stylesheet for what cannot be a variable: the Google Fonts `@import` (silently falls back offline) plus `::selection` / scrollbar decoration.

Heading/title tokens keep their original metrics (`700 24px/34px`, …); only the family swaps, so line grids stay pixel-identical to the stock UI.

## Requirements

- DeepSeek Harness with the `web` profile (any profile works — pass `--profile <name>`)
- Network access for Google Fonts (optional; falls back gracefully)
- pnpm ≥ 10 needs no `allowBuilds` entry: this package ships prebuilt `lib/` artifacts and defines no lifecycle scripts

## License

[MIT](LICENSE)
