# [bigboysdiscord.github.io](https://bigboysdiscord.github.io/)

Official website for The Big Boys.

Changes may take a few minutes to sync after being pushed.

## Local preview

No build step — it's plain HTML and CSS. To preview the site the same way GitHub Pages serves it, run this from the project folder:

```sh
py -3 -m http.server 8000
```

Then open <http://127.0.0.1:8000>. On macOS or Linux, use `python3` instead of `py -3`.

Opening `index.html` directly from your file browser also works, but a local server is closer to the real thing — relative links and fonts behave identically.

## Files

| File                 | What's in it                                                           |
| -------------------- | ---------------------------------------------------------------------- |
| `index.html`         | Home page: hero, what we're about, games we play, join prompt           |
| `rules.html`         | Server rules                                                           |
| `invite/index.html`  | Short join link: `/invite` sends visitors to the Discord invite        |
| `styles.css`         | All the styling — the black and yellow palette is in `:root` at the top |
| `assets/logo.png`    | Logo used in the header, hero and footer                               |
| `assets/favicon.png` | Circular icon for the browser tab                                      |

## Editing

- **The invite link** `https://discord.gg/9H2ghCQadn` is written in one file only: `invite/index.html`. Every join button on the site points to `invite/`, so a new invite only needs that one edit.
- **The header and footer** are duplicated on each page. Adding a page means copying both, and adding its link to the nav on every page.
- **The short join link** is `https://bigboysdiscord.github.io/invite`. GitHub Pages adds the trailing slash (`/invite/`) itself, and the page there redirects to Discord.
- **Join buttons** use `invite/` (relative), not `/invite`, so the site still works when you open `index.html` straight from your file browser.
- **Colours, spacing and the page width** come from the variables at the top of `styles.css`. Reuse them rather than hardcoding new hex values.
- **Games we play** is a set of tags sorted by how widely the title is played, most popular first. Keep new additions roughly in that order.

## Publishing

Push to `main`. GitHub Pages serves the repository root directly, with no build or deploy step.
