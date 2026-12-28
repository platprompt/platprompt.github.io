# PlatPrompt

[platprompt.github.io](https://platprompt.github.io/) showcases selected projects and research by PlatPrompt.

## Research

[AI Measured](research/ai-measured/) uses a local snapshot of 48 tasks. The recommended model for each task is an editorial choice. Cost estimates use the unrounded benchmark average for each model and effort setting.

[SEO writing lab](research/writing/) compares 32 Thai and English drafts from four models. The shelf and reader default to the site language. Select Both languages to browse all 32 drafts. Select a brief, language and section to read one draft or compare two. The examples and scores come from the 23 December 2026 reports.

Serve the project root with `python -m http.server 4876 --bind 127.0.0.1` and open [Research](http://127.0.0.1:4876/research/) to load the local JSON files.

### Report details

The chart selection reproduces 32 settings for 11 models in the 23 December 2026 report. The optional expanded view includes 52 settings for those same models. The 48 task recommendations and English notes are stored in `research/ai-measured/matrix.json`. Thai translations for this report are in `assets/report-copy.js`. The archived rates and interactive worksheet logic are in `assets/report-tools.js`. The team worksheet stores entries in the current browser.

The writing library at `/research/writing/#examples` contains 32 excerpts linking to full drafts. On refresh, keep excerpt titles, quality scores and the per-language draft JSON in sync with the source reports.

## Projects

The homepage shows a benchmark sample, an SEO excerpt and two tools. [OpenWebX](repos/openwebx/) includes the overview, featured examples, the complete gallery and setup instructions. Its separate project site at `/openwebx/` still serves the interactive demos. The [project directory](repos/) links to the introduction before the source code. [JabJor](repos/jabjor/) shows screenshots and shortcuts, plus versioned installer and portable links from [GitHub Releases](https://github.com/platprompt/jabjor/releases/latest).
