#!/usr/bin/env python3
"""Fail-closed, offline P0 audit for the ANG C514 private preview bundle.

This utility never calls WordPress and never mutates production.  It reconciles
the private Home preview and technical map with the exported WordPress
inventories, emitting a machine-readable JSON gate for staging review.
"""

from __future__ import annotations

import argparse
import csv
import json
import re
from collections import Counter
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit
from zoneinfo import ZoneInfo


HOST = "angtravelsolutions.com.br"


class HtmlInventory(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.links: list[str] = []
        self.tags: Counter[str] = Counter()
        self.meta: list[dict[str, str]] = []
        self.link_tags: list[dict[str, str]] = []

    def handle_starttag(self, tag: str, attrs) -> None:
        attributes = dict(attrs)
        self.tags[tag] += 1
        if "href" in attributes:
            self.links.append(attributes["href"])
        if tag == "meta":
            self.meta.append(attributes)
        if tag == "link":
            self.link_tags.append(attributes)


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def canonical_url(value: str) -> str:
    value = value.strip()
    if not value:
        return ""
    parts = urlsplit(value)
    path = parts.path or "/"
    if path != "/":
        path = path.rstrip("/") + "/"
    return urlunsplit((parts.scheme.lower(), parts.netloc.lower(), path, "", ""))


def internal_urls(links: list[str]) -> Counter[str]:
    urls: Counter[str] = Counter()
    for link in links:
        parsed = urlsplit(link)
        if parsed.netloc.lower() == HOST:
            urls[canonical_url(link)] += 1
    return urls


def duplicates(rows: list[dict[str, str]], key: str) -> dict[str, int]:
    counts = Counter(row.get(key, "").strip() for row in rows if row.get(key, "").strip())
    return {value: count for value, count in counts.items() if count > 1}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dir", type=Path, default=Path("."))
    args = parser.parse_args()
    base = args.dir

    preview_path = base / "ANG-Previa-Home-V13-privada.html"
    map_path = base / "ANG-Mapa-privado-de-todas-as-paginas.html"
    published_path = base / "inventario-wordpress-publicado.csv"
    technical_path = base / "inventario-tecnico-ang.csv"
    guides_path = base / "conteudo-global-guias-inventario.csv"

    preview_text = preview_path.read_text(encoding="utf-8")
    map_text = map_path.read_text(encoding="utf-8")
    preview = HtmlInventory()
    preview.feed(preview_text)
    technical_map = HtmlInventory()
    technical_map.feed(map_text)

    published = read_csv(published_path)
    technical = read_csv(technical_path)
    guides = read_csv(guides_path)

    published_urls = {canonical_url(row["URL"]) for row in published}
    technical_urls = {canonical_url(row["URL"]) for row in technical}
    preview_urls = internal_urls(preview.links)
    map_urls = internal_urls(technical_map.links)

    aliases = sorted(technical_urls - published_urls)
    preview_unknown = sorted(url for url in preview_urls if url not in technical_urls)
    map_missing = sorted(published_urls - set(map_urls))
    map_extra = sorted(set(map_urls) - technical_urls)
    unresolved_http = [
        {
            "wp_id": row["WP_ID"],
            "slug": row["Slug"],
            "url": canonical_url(row["URL"]),
            "state": row["Estado"],
        }
        for row in technical
        if row["HTTP_anônimo"] == "000"
    ]

    canonical_rel = [
        tag for tag in preview.link_tags
        if "canonical" in tag.get("rel", "").lower().split()
    ]
    viewport = any(meta.get("name", "").lower() == "viewport" for meta in preview.meta)

    findings = []
    if preview_unknown:
        findings.append({
            "severity": "P0",
            "code": "PREVIEW_NONCANONICAL_INTERNAL_LINKS",
            "detail": [
                {"url": url, "occurrences": preview_urls[url]}
                for url in preview_unknown
            ],
            "safe_staging_fix": {
                "https://angtravelsolutions.com.br/promocoes-de-fornecedores/":
                    "https://angtravelsolutions.com.br/promocoes-fornecedores/",
                "https://angtravelsolutions.com.br/yachts/":
                    "https://angtravelsolutions.com.br/yachts-cruzeiros/",
            },
        })
    if unresolved_http:
        findings.append({
            "severity": "P0",
            "code": "HTTP_000_IS_UNRESOLVED_NOT_404",
            "detail": unresolved_http,
        })
    if preview.tags["form"] == 0 or preview.tags["input"] == 0:
        findings.append({
            "severity": "P0",
            "code": "QUOTE_WIDGET_IS_PRESENTATIONAL_ONLY",
            "detail": {
                "forms": preview.tags["form"],
                "inputs": preview.tags["input"],
                "buttons": preview.tags["button"],
                "cta_links_to": "https://angtravelsolutions.com.br/fale-conosco/",
            },
        })
    embedded_media_count = len(re.findall(r"data:image/", preview_text))
    if embedded_media_count:
        findings.append({
            "severity": "P0",
            "code": "EMBEDDED_MEDIA_HAS_NO_EXTERNAL_TRACEABILITY",
            "detail": {
                "embedded_data_image_references": embedded_media_count,
                "gradient_only_offer_placeholders": len(re.findall(
                    r'<span aria-hidden="true"[^>]+height:135px;background:linear-gradient',
                    preview_text,
                )),
                "required_gate": "REAL_MEDIA_VERIFIED plus source/license and official master provenance",
            },
        })
    if not canonical_rel:
        findings.append({
            "severity": "INFO",
            "code": "PRIVATE_PREVIEW_HAS_NO_CANONICAL_TAG",
            "detail": "Acceptable only while noindex/nofollow and private; do not deploy this artifact verbatim.",
        })
    if "Área do Cliente" in preview_text or "/area-restrita-ang/" in preview_text:
        findings.append({
            "severity": "P0",
            "code": "LEGACY_RESTRICTED_AREA_NAMING",
        })

    result = {
        "cycle": "C514",
        "checked_at": datetime.now(ZoneInfo("America/Sao_Paulo")).isoformat(timespec="seconds"),
        "scope": "offline private artifacts plus exported WordPress inventories",
        "production_touched": False,
        "home_id_100_touched": False,
        "maintenance_release_authorized": False,
        "decision": "NOT_READY",
        "counts": {
            "published_canonical_urls": len(published_urls),
            "technical_rows": len(technical),
            "technical_aliases": len(aliases),
            "map_internal_urls": len(map_urls),
            "preview_internal_unique_urls": len(preview_urls),
            "preview_internal_link_occurrences": sum(preview_urls.values()),
            "global_guide_inventory_rows": len(guides),
            "http_000_unresolved": len(unresolved_http),
            "embedded_data_image_references": embedded_media_count,
        },
        "aliases_outside_canonical_inventory": aliases,
        "duplicate_slugs": duplicates(technical, "Slug"),
        "map_missing_canonical_urls": map_missing,
        "map_unexpected_urls": map_extra,
        "mobile_static_checks": {
            "viewport_present": viewport,
            "breakpoint_1100_present": "@media(max-width:1100px)" in preview_text,
            "breakpoint_720_present": "@media(max-width:720px)" in preview_text,
            "breakpoint_420_present": "@media(max-width:420px)" in preview_text,
            "native_mobile_runtime_verified": False,
        },
        "naming_static_checks": {
            "area_do_cliente_occurrences": preview_text.count("Área do Cliente"),
            "legacy_area_restrita_ang_occurrences": preview_text.count("/area-restrita-ang/"),
            "canonical_acesso_ang_occurrences": preview_text.count("/acesso-ang/"),
        },
        "findings": findings,
        "rollback": "No production change. Remove the C514 staging-only files/commit to revert.",
    }
    print(json.dumps(result, ensure_ascii=False, indent=2, sort_keys=True))
    return 1 if any(item["severity"] == "P0" for item in findings) else 0


if __name__ == "__main__":
    raise SystemExit(main())
