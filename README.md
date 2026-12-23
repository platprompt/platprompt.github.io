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

## Copy a demo specification

On a project page, choose Read prompt. Choose **Build specification** to customize the brand, pages and features without downloading a demo, or **Original source files** for instructions that use a [pinned OpenWebX checkout](https://github.com/platprompt/openwebx/tree/73ebf018f7de3fa39afe7dc666b6443ac665870f). The latter uses the verified file-copy helper. The text file link is available in specification mode. The prompts describe the current demos. We have not verified that a fresh model can reproduce every demo from the prompt alone. Plain text copies the displayed instructions. For an installed OpenWebX plugin, choose Codex or Claude Code to include its Web Studio command. The language switch changes the controls only. Model suggestions and notes stay outside the copied text. [Installation guide](https://github.com/platprompt/openwebx#install)

Run `python scripts/check_prompt_copy.py ../openwebx/docs` with Playwright and Chrome installed to check both languages and all copy modes. The test intercepts clipboard writes and uses local files.

## Preview

Run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Root-relative portfolio links assume the site is served at the domain root. OpenWebX assets are served from the published project site.


## Gallery previews

Run `python scripts/sync_previews.py ../openwebx/docs` against the reviewed release. The portfolio stores compact JPEG previews only. Full screenshots and demo code stay in OpenWebX. Each card and detail page has a fallback in the other format. [Photography credits](PHOTOGRAPHY.md)
