#!/usr/bin/env python3
"""Create a corrected private V13 preview without touching WordPress or Home 100.

The rewrite is deliberately count-locked.  It aborts if the input differs from
the audited C514 artifact, preventing a blind replacement on a newer preview.
"""

from __future__ import annotations

import argparse
from pathlib import Path


REPLACEMENTS = {
    "https://angtravelsolutions.com.br/promocoes-de-fornecedores/": (
        "https://angtravelsolutions.com.br/promocoes-fornecedores/",
        5,
    ),
    "https://angtravelsolutions.com.br/yachts/": (
        "https://angtravelsolutions.com.br/yachts-cruzeiros/",
        1,
    ),
}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    if args.input.resolve() == args.output.resolve():
        raise SystemExit("Refusing in-place rewrite; provide a separate output path.")
    if args.output.exists():
        raise SystemExit(f"Refusing to overwrite existing file: {args.output}")

    source = args.input.read_text(encoding="utf-8")
    corrected = source
    for old, (new, expected) in REPLACEMENTS.items():
        actual = source.count(old)
        if actual != expected:
            raise SystemExit(
                f"Count mismatch for {old}: expected {expected}, found {actual}; no output written."
            )
        corrected = corrected.replace(old, new)

    args.output.write_text(corrected, encoding="utf-8")
    print(f"Wrote {args.output} with {sum(value[1] for value in REPLACEMENTS.values())} link corrections.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
