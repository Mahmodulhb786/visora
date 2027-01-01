![Visora - Be seen by AI](og-image.png)

# Visora - Free AI Visibility Checker

**Be seen by AI. Paste your page HTML and get an instant AI-search readiness score: title, meta, Open Graph, schema, headings and llms.txt signals.**

Free, open source, no sign-up and no API key. Everything runs locally in the browser - your data never leaves your device.

**[Live demo](https://mahmodulhb786.github.io/visora/)** · **[AI Spotlight website](https://getaispotlight.com)** · **[AI Spotlight newsletter](https://getaispotlight.substack.com)** · **[Er Mahmodul on X](https://x.com/ermahmodul)**

Visora is built by [Er Mahmodul](https://getaispotlight.com), Full-Stack AI Engineer and founder of [AI Spotlight](https://getaispotlight.com). Read the [AI Spotlight newsletter](https://getaispotlight.substack.com) for practical AI tools for creators, freelancers, small businesses and small teams.

## Use it

- **Live demo:** https://mahmodulhb786.github.io/visora/
- **Locally:** clone the repo and open `index.html`, or run `npx serve .`

## Guide

1. Open the live demo link above.
2. Paste your website URL and click **Fetch page + robots.txt**. If the fetch is blocked, open your page, view source, copy the HTML and paste it in the big box.
3. Paste your robots.txt if you have it. Visora checks if 50 AI crawlers can read your site, including ChatGPT, Gemini, Perplexity and Claude.
4. Click run. You get a score out of 100, what passed, what failed, and the exact fixes to do first.
5. Download the report or the fixed robots.txt file and apply the fixes on your site.
6. Run the check again. A higher score means AI search can find, read and cite your page more easily.

No sign-up. No API key. Your HTML stays in your browser, nothing is uploaded.

![Visora example result](screenshot.png)

![Visora checks 50 AI crawlers](screenshot-crawlers.png)

![Visora exact fixes](screenshot-fixes.png)

![How to use Visora](screenshot-guide.png)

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
