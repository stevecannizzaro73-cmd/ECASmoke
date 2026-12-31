"""Build the online version of ECASmoke (dist/web/index.html) from the standalone HTML."""

import re

from build import OUTPUT, SOURCE, build


SEARCH = (
    "ECASMOKE est un simulateur pédagogique de ventilation pour les sapeurs-pompiers. "
    "On choisit un bâtiment et un foyer, on ouvre des portes, on place des ventilateurs et on observe "
    "la fumée, le CO et la température en plan 2D ou en coupe verticale. Simulateur de fumée, VPP, désenfumage."
)


def replace_once(document, pattern, replacement):
    document, count = re.subn(pattern, lambda _: replacement, document)
    if count != 1:
        raise ValueError(f"Expected exactly one match for {pattern}")
    return document


def build_web():
    build()
    app = (SOURCE / "app.js").read_text(encoding="utf-8")
    version = re.search(r'name: "ecasmoke-ventilation",\s+private: !0,\s+version: "([0-9.]+)"', app)[1]
    document = (OUTPUT / f"ECASMOKE-v{version}.html").read_bytes().decode("utf-8")
    # The host sets its own security policy; the offline one would block its save prompt.
    document = replace_once(document, r'<meta http-equiv="Content-Security-Policy"[^>]*>', "")
    document = replace_once(document, r"<!-- ECASMOKE : version portable hors ligne[^>]*-->\n", "")
    document = replace_once(
        document,
        r"<title>ECASMOKE — Atelier de ventilation</title>",
        "<title>ECASMOKE — Atelier de ventilation</title>"
        f'<meta name="claude:search" content="{SEARCH}">',
    )
    shim = (SOURCE / "web.js").read_text(encoding="utf-8")
    document = replace_once(document, r'<div id="root"></div>', f'<div id="root"></div><script>{shim}</script>')
    target = OUTPUT / "web"
    target.mkdir(exist_ok=True)
    (target / "index.html").write_bytes(document.encode("utf-8"))


if __name__ == "__main__":
    build_web()
