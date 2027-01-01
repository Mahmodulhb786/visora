![Visora - Be seen by AI](og-image.png)

# Visora - Free AI Visibility Checker

**Be seen by AI. Paste your page HTML and get an instant AI-search readiness score: title, meta, Open Graph, schema, headings and llms.txt signals.**

Free, open source, no sign-up and no API key. Everything runs locally in the browser - your data never leaves your device.

## Use it

- **Live demo:** enable GitHub Pages for this repo (Settings → Pages → deploy from `main`, root), then open the Pages URL.
- **Locally:** clone the repo and open `index.html`, or run `npx serve .`

```bash
git clone https://github.com/Mahmodulhb786/visora.git
cd visora
node test/run.test.js   # run the test suite
```

## How it works

- `lib.js` - pure, dependency-free logic (also loadable in Node).
- `app.js` - small browser UI wiring.
- `index.html` + `styles.css` - the page. No build step, no framework.

## Roadmap

- [ ] More templates and options based on issues
- [ ] Export/share links
- [ ] Optional AI-powered mode (bring your own key)

Issues and pull requests are welcome. If something produces weak output, open an issue with the exact input.

Want the full audit and fixes done for you? Start with [AI Spotlight](https://getaispotlight.com).

Built by **Er Mahmodul**, Full-Stack AI Engineer and founder of [AI Spotlight](https://getaispotlight.com). MIT licence - see [LICENSE](LICENSE).

## Who is it for

Creators, freelancers, small businesses and small teams who ask: "Why does ChatGPT recommend my competitor and not me?" Visora shows whether AI search can find, understand and cite your page, and exactly what to fix first.
