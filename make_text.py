import re, subprocess
from pathlib import Path

PAGE = "backend/static/index.html"

def versions():
    yield Path(PAGE).read_text(encoding="utf-8")
    log = subprocess.run(["git", "log", "--format=%H", "--", PAGE],
                         capture_output=True, text=True).stdout.split()
    for c in log:
        yield subprocess.run(["git", "show", c + ":" + PAGE],
                             capture_output=True, encoding="utf-8").stdout

for page in versions():
    start = page.find("const LANGS")
    text = page.find("const TEXT", start)
    end = re.search(r"^\};", page[text:], re.M) if start >= 0 and text >= 0 else None
    block = page[start:text + end.end()] if end else ""
    if "const EXAMPLES" in block and "const VIDEOS" in block and "<" + "/script>" not in block:
        Path("backend/static/text.js").write_text(block + "\n", encoding="utf-8")
        print("OK: created backend/static/text.js")
        break
else:
    print("Could not find the translations.")
