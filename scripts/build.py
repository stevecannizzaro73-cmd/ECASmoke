"""Build the versioned, standalone ECASmoke HTML and its documentation."""

import re
from pathlib import Path
from shutil import copyfile


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"
OUTPUT = ROOT / "dist"


def build():
    app = (SOURCE / "app.js").read_bytes()
    versions = re.findall(
        rb'name: "ecasmoke-ventilation",\s+private: !0,\s+version: "([0-9]+\.[0-9]+\.[0-9]+)",',
        app,
    )
    if len(versions) != 1:
        raise ValueError("Expected one ECASmoke version in src/app.js")
    version = versions[0].decode("ascii")
    document = (SOURCE / "index.html").read_bytes()
    assets = (
        (b"<!-- ECASMOKE_STYLES -->", b"style", (SOURCE / "styles.css").read_bytes()),
        (b"<!-- ECASMOKE_RESIDENTIAL_PLANS -->", b"script", (SOURCE / "residential-plans.js").read_bytes()),
        (b"<!-- ECASMOKE_THREE -->", b"script", (SOURCE / "vendor" / "three.js").read_bytes()),
        (b"<!-- ECASMOKE_CAR3D -->", b"script", (SOURCE / "car3d.js").read_bytes()),
        (b"<!-- ECASMOKE_MODELS3D -->", b"script", (SOURCE / "models3d.js").read_bytes()),
        (b"<!-- ECASMOKE_VIEW3D -->", b"script", (SOURCE / "view3d.js").read_bytes()),
        (b"<!-- ECASMOKE_SCRIPT -->", b"script", app),
    )
    for marker, tag, content in assets:
        if document.count(marker) != 1:
            raise ValueError(f"Expected exactly one {marker.decode()} in the HTML template")
        closing_tag = b"</" + tag + b">"
        if closing_tag[:-1].lower() in content.lower():
            raise ValueError(f"{tag.decode()} content contains an inline closing tag")
        document = document.replace(marker, b"<" + tag + b">" + content + closing_tag)

    OUTPUT.mkdir(exist_ok=True)
    (OUTPUT / f"ECASMOKE-v{version}.html").write_bytes(document)
    for name in ("Mode-emploi.md", "Historique-des-versions.md"):
        copyfile(ROOT / "docs" / name, OUTPUT / name)


if __name__ == "__main__":
    build()
