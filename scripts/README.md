# Portfolio maintenance

## Preview

Run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Root-relative portfolio links assume the site is served at the domain root. OpenWebX assets are served from the published project site.


## Gallery previews

Run `python scripts/sync_previews.py ../openwebx/docs` against the reviewed release. The canonical list of 80 gallery entries is in `repos/openwebx/index.html`. The sync also refreshes the featured images and the homepage preview. The portfolio stores compact JPEG previews only. Full screenshots and demo code stay in OpenWebX. Each card and detail page has a fallback in the other format. [Photography credits](../PHOTOGRAPHY.md)

## Check the project page controls

Run these commands from the portfolio repository root with Playwright and Chrome installed. Pass the matching OpenWebX docs directory. The test intercepts clipboard writes.

```sh
python scripts/check_prompt_copy.py ../openwebx/docs
python scripts/check_prompt_copy.py ../openwebx/docs live quick
```
