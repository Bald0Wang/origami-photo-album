#!/usr/bin/env python3
"""
Cross-platform electronic photo album asset pipeline (macOS / Linux / Windows).
Recursively scans a source folder, deduplicates by SHA-256, checks low-res files,
respects EXIF orientation (when Pillow is installed), preserves animated GIFs,
generates 560px JPEG thumbnails, and writes a file://-safe photos/manifest.js.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import struct
from pathlib import Path
from typing import Any

SUPPORTED_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp"}

try:
    from PIL import Image, ImageOps  # type: ignore
    HAS_PIL = True
except ImportError:
    HAS_PIL = False


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 16), b""):
            h.update(chunk)
    return h.hexdigest()


def fallback_image_size(path: Path) -> tuple[int, int]:
    """Minimal stdlib dimension reader for PNG/GIF/JPEG when Pillow is absent."""
    data = path.read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) >= 24:
        return struct.unpack(">II", data[16:24])
    if data[:6] in (b"GIF87a", b"GIF89a") and len(data) >= 10:
        return struct.unpack("<HH", data[6:10])
    if data[:2] == b"\xff\xd8":
        i = 2
        n = len(data)
        while i + 9 < n:
            if data[i] != 0xFF:
                i += 1
                continue
            marker = data[i + 1]
            if marker in (0xC0, 0xC1, 0xC2, 0xC3):
                h, w = struct.unpack(">HH", data[i + 5 : i + 9])
                return w, h
            if marker in (0xD8, 0xD9, 0x01) or 0xD0 <= marker <= 0xD7:
                i += 2
            else:
                seg_len = struct.unpack(">H", data[i + 2 : i + 4])[0]
                i += 2 + seg_len
    return 1200, 900


def orient_tag(w: int, h: int) -> str:
    if h <= 0:
        return "square"
    ratio = w / h
    if ratio < 0.88:
        return "portrait"
    if ratio > 1.14:
        return "landscape"
    return "square"


def main() -> None:
    parser = argparse.ArgumentParser(description="Prepare local photos for Origami Photo Album")
    parser.add_argument("--source", "-s", required=True, help="Source photo folder (scanned recursively)")
    parser.add_argument("--output", "-o", default=".", help="Album project folder (default: current dir)")
    parser.add_argument("--title", default="时光立体书", help="Album main title")
    parser.add_argument("--subtitle", default="珍藏每一帧温暖时光", help="Album subtitle")
    parser.add_argument("--cover-top", default="my memory", help="Cover small top line")
    parser.add_argument("--cover-main", default="album", help="Cover big main word")
    parser.add_argument("--theme", default="warm-winter", help="Theme preset id")
    parser.add_argument("--thumb-max", type=int, default=560, help="Max thumbnail edge in px (default: 560)")
    parser.add_argument("--low-res", type=int, default=1000, help="Low-resolution warning threshold in px")
    parser.add_argument("--order-json", default="", help="Optional UTF-8 order.json defining chapters & captions")
    args = parser.parse_args()

    src_root = Path(args.source).resolve()
    out_root = Path(args.output).resolve()
    if not src_root.is_dir():
        raise SystemExit(f"Source directory not found: {src_root}")

    photos_root = out_root / "photos"
    full_dir = photos_root / "full"
    thumb_dir = photos_root / "thumbs"
    full_dir.mkdir(parents=True, exist_ok=True)
    thumb_dir.mkdir(parents=True, exist_ok=True)

    for d in (full_dir, thumb_dir):
        for old in d.glob("photo-*"):
            if old.is_file():
                old.unlink()

    all_files = sorted(
        p for p in src_root.rglob("*") if p.is_file() and p.suffix.lower() in SUPPORTED_EXTS
    )
    if not all_files:
        raise SystemExit(f"No supported image files found under: {src_root}")

    seen_hashes: dict[str, str] = {}
    unique_files: list[dict[str, Any]] = []
    duplicates: list[tuple[str, str]] = []

    for f in all_files:
        rel = f.relative_to(src_root).as_posix()
        digest = sha256_file(f)
        if digest in seen_hashes:
            duplicates.append((rel, seen_hashes[digest]))
            continue
        seen_hashes[digest] = rel
        unique_files.append(
            {
                "path": f,
                "rel": rel,
                "name": f.name,
                "ext": f.suffix.lower(),
                "hash": digest,
            }
        )

    album_title = args.title
    album_subtitle = args.subtitle
    cover_top = args.cover_top
    cover_main = args.cover_main
    theme = args.theme
    chapters: list[dict[str, Any]] = [
        {"id": "all", "index": 1, "name": "全部回忆", "sub": "按时间与画面整理"}
    ]
    ordered_items: list[dict[str, Any]] = []

    order_path = Path(args.order_json) if args.order_json else None
    if order_path and order_path.is_file():
        cfg = json.loads(order_path.read_text(encoding="utf-8"))
        meta = cfg.get("meta") or {}
        album_title = meta.get("title") or album_title
        album_subtitle = meta.get("subtitle") or album_subtitle
        cover_top = meta.get("coverTop") or cover_top
        cover_main = meta.get("coverMain") or cover_main
        theme = meta.get("theme") or theme
        if cfg.get("chapters"):
            chapters = cfg["chapters"]

        by_rel = {u["rel"].lower(): u for u in unique_files}
        by_name: dict[str, dict[str, Any]] = {}
        for u in unique_files:
            by_name.setdefault(u["name"].lower(), u)
        by_hash = {u["hash"].lower(): u for u in unique_files}
        matched: set[str] = set()

        for entry in cfg.get("photos") or []:
            hit = None
            h_val = (entry.get("hash") or "").lower()
            if h_val and h_val in by_hash:
                hit = by_hash[h_val]
            if not hit and entry.get("source"):
                sk = str(entry["source"]).replace("\\", "/").lower()
                hit = by_rel.get(sk) or by_name.get(sk)
            if hit and hit["hash"] not in matched:
                matched.add(hit["hash"])
                ordered_items.append(
                    {
                        "src": hit,
                        "chapterId": entry.get("chapterId") or chapters[0]["id"],
                        "caption": entry.get("caption") or Path(hit["name"]).stem,
                    }
                )

        for u in unique_files:
            if u["hash"] not in matched:
                ordered_items.append(
                    {
                        "src": u,
                        "chapterId": chapters[-1]["id"],
                        "caption": Path(u["name"]).stem,
                    }
                )
    else:
        for u in unique_files:
            ordered_items.append(
                {
                    "src": u,
                    "chapterId": "all",
                    "caption": Path(u["name"]).stem,
                }
            )

    chapter_names = {c["id"]: c["name"] for c in chapters}
    pad = 3 if len(ordered_items) >= 100 else 2
    manifest_photos: list[dict[str, Any]] = []
    low_res_warnings: list[tuple[int, str, str]] = []

    for idx, item in enumerate(ordered_items, start=1):
        src = item["src"]
        num_str = f"{idx:0{pad}d}"
        ext = src["ext"]
        is_gif = ext == ".gif"

        full_name = f"photo-{num_str}{ext}"
        full_dest = full_dir / full_name
        shutil.copy2(src["path"], full_dest)
        thumb_rel = f"photos/full/{full_name}"

        if HAS_PIL:
            with Image.open(src["path"]) as im:
                if is_gif:
                    w, h = im.size
                else:
                    im = ImageOps.exif_transpose(im)
                    w, h = im.size
                    if max(w, h) > args.thumb_max or ext != ".jpg":
                        thumb_name = f"photo-{num_str}.jpg"
                        thumb_dest = thumb_dir / thumb_name
                        thumb_im = im.convert("RGB")
                        thumb_im.thumbnail((args.thumb_max, args.thumb_max), Image.Resampling.LANCZOS)
                        thumb_im.save(thumb_dest, format="JPEG", quality=88, optimize=True)
                        thumb_rel = f"photos/thumbs/{thumb_name}"
        else:
            w, h = fallback_image_size(src["path"])

        if max(w, h) < args.low_res and not is_gif:
            low_res_warnings.append((idx, src["rel"], f"{w}x{h}"))

        ch_id = item["chapterId"]
        manifest_photos.append(
            {
                "id": f"p{num_str}",
                "index": idx,
                "chapterId": ch_id,
                "chapterName": chapter_names.get(ch_id, ch_id),
                "caption": item["caption"],
                "full": f"photos/full/{full_name}",
                "thumb": thumb_rel,
                "width": w,
                "height": h,
                "orient": orient_tag(w, h),
                "isGif": is_gif,
                "sourceName": src["rel"],
                "sha256": src["hash"][:12],
            }
        )

    meta_obj = {
        "title": album_title,
        "subtitle": album_subtitle,
        "coverTop": cover_top,
        "coverMain": cover_main,
        "theme": theme,
        "count": len(manifest_photos),
    }

    js_lines = [
        "// Auto-generated electronic photo album manifest (file:// safe, zero CORS)",
        f"window.ALBUM_META = {json.dumps(meta_obj, ensure_ascii=False, indent=2)};",
        f"window.ALBUM_CHAPTERS = {json.dumps(chapters, ensure_ascii=False, indent=2)};",
        f"window.ALBUM_PHOTOS = {json.dumps(manifest_photos, ensure_ascii=False, indent=2)};",
    ]
    manifest_path = photos_root / "manifest.js"
    manifest_path.write_text("\n".join(js_lines) + "\n", encoding="utf-8")

    print("=== Album Asset Preparation Complete ===")
    print(f"Source        : {src_root}")
    print(f"Output        : {out_root}")
    print(f"Pillow Thumb  : {'enabled' if HAS_PIL else 'not installed (using originals as thumbs; pip install pillow for smaller thumbs)'}")
    print(f"Total Scanned : {len(all_files)}")
    print(f"Unique Kept   : {len(manifest_photos)}")
    print(f"Duplicates    : {len(duplicates)}")
    print(f"Low-Res (<{args.low_res}px): {len(low_res_warnings)}")
    print(f"Manifest      : {manifest_path}")

    if duplicates:
        print("\n[Skipped Duplicates]")
        for skipped, orig in duplicates:
            print(f"  - {skipped}  (same as {orig})")
    if low_res_warnings:
        print("\n[Low-Resolution Warnings]")
        for idx, rel, size in low_res_warnings:
            print(f"  - #{idx:02d} {rel} ({size})")


if __name__ == "__main__":
    main()
