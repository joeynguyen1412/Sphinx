# /// script
# requires-python = ">=3.10"
# dependencies = ["PyYAML==6.0.3"]
# ///
"""Rebuild the discovery index from cached upstream files. No upstream code runs."""
from pathlib import Path
import csv, json, re, sys
import yaml

root = Path(__file__).resolve().parents[1] / "references"
cache = Path(sys.argv[1])
manifest = json.loads((root / "upstream.json").read_text())
topics = {
    "search": "search|query", "download": "download|export", "chart": "chart|graph|plot",
    "pagination": "paginat|next page", "data-table": "table|grid|column|sort",
    "dialog": "modal|dialog", "file-upload": "upload|attachment", "date-picker": "date|calendar",
    "slider": "slider|volume", "menu": "menu", "select": "dropdown|select",
    "tabs": "tabs?|tabbed", "checkbox": "checkbox", "radio-group": "radio",
    "tooltip": "tooltip", "button": "button|cta", "link": "link", "text-input": "input|field",
    "form": "form|validation|error", "navigation": "nav|route|redirect",
    "card": "card", "image": "image|photo|avatar", "feed": "feed|notification",
    "layout": "layout|font|color|theme|spacing|style|typography|responsive"
}

def topic(text):
    return next((name for name, pattern in topics.items()
                 if re.search(r"\b(?:" + pattern + ")", text, re.I)), "other")

def extract(source, text):
    if source == "zag":
        for line, value in enumerate(text.splitlines(), 1):
            match = re.match(r'^\s*test\(("(?:[^"\\]|\\.)*")', value)
            if match:
                yield [line, json.loads(match[1])]
    elif source == "uswds":
        for i, item in enumerate(yaml.safe_load(text)["test_items"], 1):
            yield [i, item["test_type"], item["summary"].strip()]
    elif source == "aria-at":
        for i, row in enumerate(csv.DictReader(text.splitlines(keepends=True)), 1):
            yield [i, row["testId"], row.get("mode", "").lower()]
    elif source == "niche":
        for i, item in enumerate(json.loads(text)["evals"], 1):
            yield [i, item["id"], topic(item["prompt"])]
    elif source == "playwright":
        for section in re.findall(r"^#### (\d+\.\d+)\.", text, re.M):
            yield [section]
    elif source == "webuiproof":
        for category, cases in json.loads(text)["test_cases"].items():
            for i, item in enumerate(cases, 1):
                yield [category, i, item["id"], topic(str(item.get("coverage_element") or item["name"]))]

for source, files in manifest.items():
    index = {}
    for key, url in files.items():
        folder = cache / source
        path = folder / key
        if not path.exists():
            from urllib.request import urlopen
            folder.mkdir(exist_ok=True, parents=True)
            assert re.fullmatch(r"https://github.com/[\w.-]+/[\w.-]+/blob/[a-f0-9]{40}/[\w./-]+", url)
            raw = url.replace("github.com", "raw.githubusercontent.com").replace("/blob/", "/")
            with urlopen(raw, timeout=30) as response:
                data = response.read()
            path.write_bytes(data)
        rows = list(extract(source, path.read_text(encoding="utf-8-sig")))
        assert rows, path
        index[key] = rows
    print(source, len(index), sum(map(len, index.values())))
    target = root / "index" / (source + ".json")
    target.parent.mkdir(exist_ok=True)
    target.write_text("{\n" + ",\n".join(
        "  " + json.dumps(k) + ": [\n    " + ",\n    ".join(json.dumps(row, ensure_ascii=False) for row in rows) + "\n  ]"
        for k, rows in index.items()) + "\n}\n", encoding="utf-8")
