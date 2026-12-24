"""Run from the Among-Sus folder: python3 make_text.py
Copies your languages, videos, examples and translations into static/text.js."""
import re
import subprocess
from pathlib import Path

PAGE = "backend/static/index.html"


def versions():
    """The page on disk first, then older commits, newest first."""
    if Path(PAGE).exists():
        yield Path(PAGE).read_text(encoding="utf-8")
    log = subprocess.run(["git", "log", "--format=%H", "--", PAGE],
                         capture_output=True, text=True).stdout.split()
    for commit in log:
        yield subprocess.run(["git", "show", f"{commit}:{PAGE}"],
                             capture_output=True, encoding="utf-8").stdout


for page in versions():
    start = page.find("const LANGS")
    text = page.find("const TEXT", start)
    end = re.search(r"^\};", page[text:], re.M) if start >= 0 and text >= 0 else None
    block = page[start:text + end.end()] if end else ""
    if block and "const EXAMPLES" in block and "const VIDEOS" in block and "<" + "/script>" not in block:
        Path("backend/static/text.js").write_text(block + "\n", encoding="utf-8")
        print("OK: created backend/static/text.js")
        break
else:
    print("Could not find the translations. Send me this message.")