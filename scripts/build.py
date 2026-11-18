"""Assemble the standalone, offline ECASmoke HTML file."""

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"
OUTPUT = ROOT / "dist" / "ECASmoke.html"


def build():
    document = (SOURCE / "index.html").read_bytes()
    assets = (
        (b"<!-- ECASMOKE_STYLES -->", b"style", "styles.css"),
        (b"<!-- ECASMOKE_SCRIPT -->", b"script", "app.js"),
    )
    for marker, tag, filename in assets:
        if document.count(marker) != 1:
            raise ValueError(f"Expected exactly one {marker.decode()} in the HTML template")
        content = (SOURCE / filename).read_bytes()
        closing_tag = b"</" + tag + b">"
        if closing_tag[:-1].lower() in content.lower():
            raise ValueError(f"{filename} contains an inline closing tag")
        document = document.replace(marker, b"<" + tag + b">" + content + closing_tag)

    OUTPUT.parent.mkdir(exist_ok=True)
    OUTPUT.write_bytes(document)


if __name__ == "__main__":
    build()
