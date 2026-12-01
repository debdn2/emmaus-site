#!/usr/bin/env python3
"""Build preview/site.css and preview/site.js from the features switched on in features.txt.

A line in features.txt is a feature name. "# name" switches that feature off.
Any other line starting with "#" is a comment.
"""
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FEATURES = ROOT / "features"
NAME = re.compile(r"^[a-z0-9][a-z0-9-]*$")


def read_list():
    on, off = [], []
    for raw in (ROOT / "features.txt").read_text().splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith("#"):
            rest = line.lstrip("#").strip()
            if NAME.match(rest) and ((FEATURES / f"{rest}.css").exists() or (FEATURES / f"{rest}.js").exists()):
                off.append(rest)
            continue
        if not NAME.match(line):
            sys.exit(f"features.txt: not a feature name: {line!r}")
        on.append(line)
    return on, off


def main():
    on, off = read_list()
    missing = [n for n in on if not (FEATURES / f"{n}.css").exists() and not (FEATURES / f"{n}.js").exists()]
    if missing:
        sys.exit(f"features.txt lists features with no files: {', '.join(missing)}")

    # One build number shared by site.css and site.js, so a page can tell when a cached copy of one
    # is out of step with the other (base.js then fetches both fresh).
    digest = hashlib.sha1()
    for name in on:
        for ext in (".css", ".js"):
            f = FEATURES / f"{name}{ext}"
            if f.exists():
                digest.update(f"{name}{ext}\n".encode() + f.read_bytes())
    build = digest.hexdigest()[:10]

    head = (
        "/*\n"
        " * Emmaus Connection Co. Built by scripts/build.py from features.txt; do not edit by hand.\n"
        " * Edit features/, run the build, check with ?preview, then scripts/promote.sh.\n"
        f" * On:  {', '.join(on) or '(none)'}\n"
        f" * Off: {', '.join(off) or '(none)'}\n"
        " */\n"
    )

    css = [head, f':root {{ --emm-build: "{build}"; }}\n']
    js = [head,
          f'window.EMM_BUILD = "{build}";\nwindow.EMM_STOP = false;\n',
          f"window.EMM_FEATURES = {on!r};\n".replace("'", '"')]
    for name in on:
        c, j = FEATURES / f"{name}.css", FEATURES / f"{name}.js"
        if c.exists():
            css.append(f"\n/* ===== feature: {name} ===== */\n{c.read_text().strip()}\n")
        if j.exists():
            js.append(
                f"\n/* ===== feature: {name} ===== */\n"
                f"if (!window.EMM_STOP) try {{ (function () {{\n{j.read_text().strip()}\n}})(); }}"
                f" catch (e) {{ console.warn(\"[emmaus] feature '{name}' failed\", e); }}\n"
            )

    (ROOT / "preview" / "site.css").write_text("".join(css))
    (ROOT / "preview" / "site.js").write_text("".join(js))
    print(f"built preview/ (build {build}) with {len(on)} on: {', '.join(on)}" + (f" | off: {', '.join(off)}" if off else ""))


if __name__ == "__main__":
    main()
