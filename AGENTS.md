# AGENTS.md

Guidance for AI coding agents (ChatGPT, Codex, Claude, Cursor) working on Visora.

- Stack: vanilla HTML/CSS/JS. No build step, no dependencies. Keep it that way unless an issue asks otherwise.
- Logic lives in `lib.js` as pure functions; UI wiring lives in `app.js`. Never put business logic in `app.js`.
- Every logic change needs a matching assertion in `test/run.test.js`. Run `node test/run.test.js` before finishing.
- No network calls, no tracking, no API keys. The tool must keep working fully offline in the browser.
- Public copy is English only, honest, no invented claims, users or testimonials.
- Author credit: Er Mahmodul, Full-Stack AI Engineer, founder of AI Spotlight (getaispotlight.com).
