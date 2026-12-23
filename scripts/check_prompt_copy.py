"""Compare copy payloads with the matching OpenWebX specs in an isolated browser."""

import statistics
import sys
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

pp = Path(__file__).resolve().parents[1]
ow = Path(sys.argv[1]).resolve()
live = "live" in sys.argv


def serve(r):
    u = urlparse(r.request.url)
    if u.netloc != "platprompt.github.io":
        return r.abort()
    path = u.path
    if path.endswith("/"):
        path += "index.html"
    file = ow / path[10:] if path.startswith("/openwebx/") else pp / path.lstrip("/")
    if file.is_file():
        r.fulfill(path=file)
    else:
        r.fulfill(status=404, body="")


files = sorted((ow / "prompts").glob("*.txt"))
assert files and len(files) == sum(
    "data-prompt=" in page.read_text(encoding="utf8")
    for page in (pp / "work").glob("*/index.html")
)
lens = [len(f.read_text(encoding="utf8").split()) for f in files]
print("word count", min(lens), statistics.median(lens), max(lens), flush=True)
with sync_playwright() as pw:
    b = pw.chromium.launch(channel="chrome")
    p = b.new_page()
    p.set_default_timeout(10000)
    if not live:
        p.route("**/*", serve)
    p.add_init_script(
        """Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{if(window.rejectCopyTest)throw Error();window.qaCopyPayload=t;}}});"""
    )
    n = 0
    for i, f in enumerate(files):
        k = f.stem
        html = (pp / "work" / k / "index.html").read_text(encoding="utf8")
        assert f"/prompts/{k}.txt" in html and html.index(
            "prompt-guidance"
        ) < html.index("data-prompt=")
        if "quick" in sys.argv and k not in [
            "vanta",
            "atlas",
            "zestpop",
            "northbank",
            "commonplace",
        ]:
            continue
        body = f.read_text(encoding="utf8")
        for lang, w in [("th", 320 if i % 2 else 390), ("en", 1440)]:
            p.set_viewport_size({"width": w, "height": 870})
            p.goto(
                f"https://platprompt.github.io/work/{k}/?lang={lang}&qa=spec8{w}#prompt",
                wait_until="domcontentloaded",
            )
            p.locator("pre.prompt-content").wait_for(state="visible")
            assert p.locator("html").get_attribute("lang") == lang
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"), (
                k,
                w,
                p.evaluate("document.documentElement.scrollWidth"),
            )
            assert p.locator(".prompt-method select").input_value() == "spec"
            assert p.locator(".prompt-client select").input_value() == "plain"
            guidance = p.locator(".prompt-guidance").inner_text()
            assert ("ไม่ต้องดาวน์โหลด" if lang == "th" else "No demo download") in guidance
            assert "copy_demo.py" not in body and "github.com/platprompt" not in body
            for value, prefix in [
                ("plain", ""),
                ("codex", "$web-studio --full\n"),
                ("claude", "/openwebx:web-studio --full\n"),
            ]:
                el = p.locator(".prompt-client select")
                el.select_option(value)
                assert p.locator(".prompt-content").text_content() == prefix + body, (
                    k,
                    value,
                    p.locator(".prompt-content").text_content()[:100],
                )
                p.evaluate("window.qaCopyPayload=null")
                p.locator(".prompt-copy").evaluate("e=>e.click()")
                assert p.evaluate("window.qaCopyPayload") == prefix + body, (
                    k,
                    value,
                    p.locator(".prompt-status").inner_text(),
                )
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"), (
                    k,
                    value,
                    w,
                )
                n += 1
                method = p.locator(".prompt-method select")
                method.select_option("source")
                assert p.locator(".prompt-actions a").is_hidden()
                baseline = p.locator("pre.prompt-content").text_content()
                assert baseline.startswith(prefix + "Use the original OpenWebX")
                assert f"scripts/copy_demo.py {k} ../{k}-preview" in baseline
                assert f"docs/demos/{k}/" in baseline
                revision = html.split("/tree/")[1].split("/")[0]
                assert len(revision) == 40 and revision in baseline
                assert "GPT-" not in baseline and guidance not in baseline
                p.locator(".prompt-copy").evaluate("e=>e.click()")
                assert p.evaluate("window.qaCopyPayload") == baseline
                method.select_option("spec")
                assert p.locator(".prompt-actions a").is_visible()
                n += 1
            if k in ["vanta", "atlas", "zestpop"]:
                p.evaluate("window.rejectCopyTest=true")
                p.locator(".prompt-copy").click()
                assert (
                    p.evaluate("window.getSelection().toString().trim()")
                    == (prefix + body).strip()
                ), k
                p.locator(".prompt-client select").select_option("plain")
                p.locator(".project-prompt").evaluate("e=>e.scrollIntoView()")
                assert p.locator("pre strong").count() == 7
                p.locator(
                    "[data-lang=" + ("en" if lang == "th" else "th") + "]"
                ).click()
                assert p.locator(".prompt-content").text_content() == body
        if i % 20 == 0:
            print(k, n, flush=True)
    print("verified", n, "payloads")
    b.close()
