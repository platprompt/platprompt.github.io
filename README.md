# PlatPrompt

[![PlatPrompt - AI made simple](covers/platprompt.webp)](https://platprompt.github.io/)

**Create. Automate. Innovate.**

[PlatPrompt](https://platprompt.github.io/) is the public portfolio for independent projects, tools and research. Browse the site in English or Thai.

| Explore | What you can do |
| --- | --- |
| [Projects](https://platprompt.github.io/repos/) | Find project overviews and their source repositories. |
| [Showcase](https://platprompt.github.io/#work) | Filter examples by use case or industry and visit a live project. |
| [Research](https://platprompt.github.io/research/) | Explore AI Measured and the Thai and English writing study. |
| [PAPAYIW](https://papayiwlab.github.io/) | Visit the related portfolio. |

## Project ownership

This repository holds the portfolio pages, visual identity, project descriptions, links and public research summaries. Individual projects maintain their own releases and documentation.

The [OpenWebX repository](https://github.com/platprompt/openwebx) owns its plugin, prompts, previews and [live examples](https://platprompt.github.io/openwebx/). Earlier demo URLs forward to that project.

## Preview

Run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Root-relative portfolio links assume the site is served at the domain root. OpenWebX assets are served from the published project site.


## Gallery previews

Run `python scripts/sync_previews.py ../openwebx/docs` against the reviewed release. The portfolio stores compact JPEG previews only. Full screenshots and demo code stay in OpenWebX. Each card and detail page has a fallback in the other format. [Photography credits](PHOTOGRAPHY.md)
