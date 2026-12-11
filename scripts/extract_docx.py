#!/usr/bin/env python3
"""
Extracción determinística del archivo fuente único:
PAGRYS_APESEG_Contenido_Completo_Antigravity.docx

Lee directamente word/document.xml en UTF-8, verifica la integridad carácter por carácter
y divide el compendio en:
  - raw_sources/00_header.md
  - raw_sources/01_intro.md
  - raw_sources/02_marco.md
  - raw_sources/03_micro.md
  - raw_sources/04_obligatorios.md
"""

from __future__ import annotations

import hashlib
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

DOCX_PATH = Path(
    "/home/antigravity/upload/2d663e6f-f455-4645-b8f6-eaf7bc8deb0c/"
    "PAGRYS_APESEG_Contenido_Completo_Antigravity.docx"
)
PROJECT_ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = PROJECT_ROOT / "raw_sources"
W_NS = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}


def extract_paragraphs(docx_path: Path) -> list[str]:
    with zipfile.ZipFile(docx_path, "r") as zf:
        xml_bytes = zf.read("word/document.xml")

    root = ET.fromstring(xml_bytes)
    body = root.find("w:body", W_NS)
    if body is None:
        raise RuntimeError("No se encontró w:body en word/document.xml")

    tables = root.findall(".//w:tbl", W_NS)
    if tables:
        raise RuntimeError(
            f"Se detectaron {len(tables)} tablas XML (w:tbl); requiere extractor tabular."
        )

    paragraphs: list[str] = []
    for p in body.findall("w:p", W_NS):
        chunks: list[str] = []
        for elem in p.iter():
            tag = elem.tag.split("}")[-1]
            if tag == "t" and elem.text:
                chunks.append(elem.text)
            elif tag == "tab":
                chunks.append("\t")
            elif tag == "br":
                chunks.append("\n")
        paragraphs.append("".join(chunks))
    return paragraphs


def find_course_starts(paragraphs: list[str]) -> list[tuple[int, str]]:
    """
    Detecta el índice de inicio (la línea de '====' inmediatamente anterior)
    de cada cabecera CURSO 1..4.
    """
    starts: list[tuple[int, str]] = []
    pattern = re.compile(r"^CURSO\s+([1-4]):\s+(.+)$")
    for idx, line in enumerate(paragraphs):
        m = pattern.match(line.strip())
        if m:
            # Retroceder 1 línea si la anterior es separador '===='
            start_idx = idx - 1 if idx > 0 and paragraphs[idx - 1].startswith("====") else idx
            starts.append((start_idx, line.strip()))
    if len(starts) != 4:
        raise RuntimeError(f"Se esperaban 4 cursos, se detectaron {len(starts)}: {starts}")
    return starts


def audit_course_file(name: str, lines: list[str]) -> dict:
    text = "\n".join(lines)
    h2_blocks = [
        {"line": i + 1, "heading": ln.strip()}
        for i, ln in enumerate(lines)
        if ln.strip().startswith("## ")
    ]
    h3_blocks = [
        {"line": i + 1, "heading": ln.strip()}
        for i, ln in enumerate(lines)
        if ln.strip().startswith("### ")
    ]
    latex_matches = [
        {"line": i + 1, "content": ln.strip()}
        for i, ln in enumerate(lines)
        if "$$" in ln
    ]
    no_consta_count = text.count("NO CONSTA EN LA FUENTE BASE")
    return {
        "file": name,
        "lines": len(lines),
        "non_empty_lines": sum(1 for ln in lines if ln.strip()),
        "chars": len(text),
        "sha256": hashlib.sha256(text.encode("utf-8")).hexdigest()[:16],
        "h2_count": len(h2_blocks),
        "h2_blocks": h2_blocks,
        "h3_count": len(h3_blocks),
        "latex_occurrences": latex_matches,
        "no_consta_count": no_consta_count,
    }


def main() -> int:
    if not DOCX_PATH.exists():
        print(f"ERROR: No existe {DOCX_PATH}", file=sys.stderr)
        return 1

    RAW_DIR.mkdir(parents=True, exist_ok=True)
    paragraphs = extract_paragraphs(DOCX_PATH)
    starts = find_course_starts(paragraphs)

    boundaries = [
        ("00_header.md", 0, starts[0][0]),
        ("01_intro.md", starts[0][0], starts[1][0]),
        ("02_marco.md", starts[1][0], starts[2][0]),
        ("03_micro.md", starts[2][0], starts[3][0]),
        ("04_obligatorios.md", starts[3][0], len(paragraphs)),
    ]

    full_text = "\n".join(paragraphs) + "\n"
    (RAW_DIR / "_full_extracted.md").write_text(full_text, encoding="utf-8")

    reconstructed: list[str] = []
    manifest = {
        "source_docx": str(DOCX_PATH),
        "total_paragraphs": len(paragraphs),
        "total_chars": len(full_text),
        "full_sha256": hashlib.sha256(full_text.encode("utf-8")).hexdigest(),
        "files": [],
    }

    for filename, start, end in boundaries:
        slice_lines = paragraphs[start:end]
        reconstructed.extend(slice_lines)
        out_path = RAW_DIR / filename
        out_path.write_text("\n".join(slice_lines) + "\n", encoding="utf-8")
        info = audit_course_file(filename, slice_lines)
        info["docx_line_start"] = start + 1
        info["docx_line_end"] = end
        manifest["files"].append(info)

    # Verificación determinística de 0% pérdida
    reconstructed_text = "\n".join(reconstructed) + "\n"
    assert reconstructed == paragraphs, "ERROR: Diferencia en párrafos reconstruidos"
    assert reconstructed_text == full_text, "ERROR: Diferencia en texto reconstruido"
    manifest["lossless_verified"] = True

    (RAW_DIR / "_manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(json.dumps(manifest, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
