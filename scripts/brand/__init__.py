"""The values of BHD Group, BHD Printing & Designing and BHD Digital & Technology.

build_hub.py and build_tokens_json.py read them here. Each <name>.json is an exact copy of the
web file in the Kit of the brand guideline. Never type a value into it. To take new values:

    K="$HOME/claude/outputs/bhd-group-brand/Kit"
    cp "$K/BHD Group/Web/tokens.json" scripts/brand/bhd.json
    cp "$K/BHD Printing & Designing/Web/tokens.json" scripts/brand/bhd-printing.json
    cp "$K/BHD Digital & Technology/Web/tokens.json" scripts/brand/bhd-digital.json
    npm run build:hub && npm run build:tokens
"""
import json
from pathlib import Path

NAMES = {
    "bhd": "BHD Group",
    "bhd-printing": "BHD Printing & Designing",
    "bhd-digital": "BHD Digital & Technology",
}


def load(name):
    d = json.loads((Path(__file__).parent / (name + ".json")).read_text(encoding="utf-8"))
    role = {k: v["$value"] for k, v in d["color"].items()}
    if name == "bhd-printing":
        role["ink-soft"] = "#55565b"  # the papers of the print shop use this grey; the Kit web file still says #727375
    return {
        "name": NAMES[name],
        "logo": "bhd-group" if name == "bhd" else name,  # src/logos/<logo>-logo-on-light.svg and -white.svg
        "hues": {k: {"value": v["$value"], "use": v.get("$description", "")} for k, v in d["brand"].items()},
        "role": role,
        "font": {lang: {k: (v["$value"][0] if isinstance(v["$value"], list) else v["$value"]) for k, v in f.items()}
                 for lang, f in d["font"].items()},
        "fontUrl": d["fonts-link"]["$description"],
        "letters": '"ss03"' if name == "bhd-printing" else "normal",
    }
