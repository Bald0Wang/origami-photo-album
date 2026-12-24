---
name: electronic-photo-album
description: >-
  Build self-contained, interactive electronic photo albums (电子相册) from any
  local photo folder—supporting baby growth logs, travel diaries, weddings,
  family yearbooks, graduations, pet albums, or portfolios. Features upfront
  stylistic customization (visual theme, 3D origami pop-up storybook vs. 2D
  curated photo wall, sorting strategy, ambient particles & audio), recursive
  deduplication & visual narrative curation, orientation-aware wall framing,
  3D orbit/pan/wheel-zoom camera controls, full-screen chaptered photo wall,
  and full-resolution lightbox slideshow. Use whenever the user asks to turn
  photos into an electronic photo album, 3D pop-up photo book, interactive
  photo wall, scrapbook album, or update/re-style an existing photo album
  (触发词：电子相册、照片墙、立体书相册、3D相册、互动相册、成长相册、旅行相册、婚礼相册、回忆录相册).
  Excludes remote server deployment.
---

# Electronic Photo Album Builder（通用互动电子相册）

Build a standalone, zero-dependency electronic photo album in its own output folder (`index.html` + `photos/`) that works identically via direct `file://` double-click and any local web server.

> **Scope**: This skill covers creative direction, photo curation, asset processing, front-end implementation, incremental photo updates, and local visual QA. It intentionally **excludes deployment** (do not configure SSH, remote hosts, or cloud publishing unless the user explicitly asks later).

---

## Workflow Overview

1. **Phase 1 — Upfront Style & Structure Selection**: Present stylistic variations and layout choices *before* writing code so the user picks the look, structure, sorting method, and atmosphere.
2. **Phase 2 — Photo Ingestion, Deduplication & Curation**: Recursively scan source folders, deduplicate by SHA-256, check resolution/GIFs, optionally inspect images visually for narrative ordering, generate thumbnails, and emit `photos/manifest.js`.
3. **Phase 3 — Album Implementation**: Generate the standalone HTML/CSS/JS album matching the chosen theme and viewing mode (default: **3D Origami Pop-up Storybook + Full-Screen Photo Wall + Full-Resolution Lightbox**).
4. **Phase 4 — Local Verification & Incremental Updates**: Verify visually in the browser (0 errors, HUD clearance, no head cropping, 3D controls, lightbox), and handle future "add photos / interleave / swap to originals" requests cleanly.

---

## Phase 1: Upfront Style & Structure Selection（先让用户选择风格与形态）

Before generating the album, gather the user's preferences using `ask_question` (skip any dimension the user already specified in their prompt). Keep questions crisp and put the recommended option first.

### Recommended Upfront Questions

1. **视觉风格主题（Visual Theme）** — see [references/themes.md](./references/themes.md) for exact palettes, frames, props, particles, and soundscapes:
   - **手绘暖冬立体书（推荐 · 经典温暖）** — 奶油水彩纸、松绿墨线、暖红金点缀、拍立得+和纸胶带、飘雪与八音盒
   - **春日樱花手账（清新浪漫）** — 和纸浅粉与抹茶墨色、漂浮花瓣、贴纸印章、五声风铃音色
   - **复古胶片暗房（质感纪实）** — 深胡桃暖黑底、35mm 胶片齿孔框、胶片微粒与浮尘、暖调 Lo-Fi 氛围
   - **极简美术馆白墙（高级策展）** — 纯白展墙+石膏灰、细框卡纸与展签铭牌、柔和聚光、极简环境音
   - **童趣绘本成长记（亲子/萌宠）** — 奶油绘本纸、彩旗与暖色蜡笔线、摇椅/积木折纸小道具、摇篮铃音
   - **仲夏海岛明信片（旅行/度假）** — 日光米沙与海盐蓝、航空邮戳相框、日光微芒、木琴轻奏
   - **浪漫花房婚礼（婚礼/情侣）** — 象牙亚麻肌理、香槟金与鼠尾草绿、压花画框、竖琴琶音
   *(用户也可以混合自定义：如“极简白墙配色 + 拍立得相框 + 樱花粒子”。)*

2. **呈现形态与页面密度（Presentation Mode）**:
   - **3D 立体翻页书 + 全屏照片墙（推荐）** — 封面 → 多页 3D 折纸立体场景（每面墙 2 张大尺寸自适应照片，每跨页 4 张，页数按 `ceil(N / 4)` 自动生成）+ 3D 视角拖拽/滚轮缩放 + 一键展开全屏分章节照片墙与原图灯箱。
   - **高密度 3D 立体书（适合 80+ 张大相册）** — 每面墙 2×2 共 4 张（每跨页 8 张），减少翻页总数。
   - **纯 2D 策展照片墙（轻量直达）** — 不含 3D 翻页书，直接展示分章节瀑布流/统一网格、筛选排序与全屏灯箱幻灯片。

3. **照片排序与叙事方式（Sorting & Storytelling）**:
   - **按照片内容智能编排故事线（推荐）** — 结合缩略图视觉内容划分章节与顺序（如成长阶段、旅程路线、婚礼流程），并为每张照片配简短中文标题。**绝不盲信文件导出时间戳。**
   - **按拍摄时间 / 文件名顺序** — 严格依据 EXIF 拍摄时间或文件名排序。
   - **按原文件夹 / 场景主题分组** — 沿用子文件夹结构或按人像/风景/特写等主题分章。
   - **按用户自定义章节大纲** — 由用户指定分组与标题。

4. **动态氛围与音效（Atmosphere & Audio）**:
   - **主题动态粒子 + 可开关程序化配乐（默认静音、点击开启）（推荐）** — 纯 Canvas 粒子与 Web Audio 合成器，零外部音频依赖。
   - **仅动态粒子（无音乐按钮）**
   - **纯净静态模式（无粒子、无音乐，最清爽省电）**
   - **使用本地音频文件** — 嵌入用户提供的 `.mp3` / `.m4a` 文件作为可选配乐。

Also confirm (if not stated):
- **相册标题 / 副标题**（如未指定，根据照片主题自动拟定优雅中英双语标题）。
- **独立输出文件夹路径**（始终新建独立项目文件夹，**绝不覆盖**用户的原始照片目录）。

---

## Phase 2: Photo Ingestion, Deduplication & Curation（素材管线与视觉策展）

Never hardcode raw source paths with spaces/non-ASCII filenames into HTML, and never load album metadata via `fetch('manifest.json')` (which breaks under `file://` due to browser CORS).

### Step 2.1 — Recursive Scan, Dedup & Asset Preparation

On Windows, run the bundled helper script [scripts/prepare_album_assets.ps1](./scripts/prepare_album_assets.ps1) (or implement equivalent logic on macOS/Linux):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\pipi\.gemini\config\skills\electronic-photo-album\scripts\prepare_album_assets.ps1" `
  -SourceDir "<path-to-source-photos>" `
  -OutputDir "<path-to-new-album-folder>"
```

What the pipeline guarantees:
1. **Recursive Scan**: Scans all nested subfolders (e.g., `新增/`, `Day1/`, `精选/`) so no photos are silently missed.
2. **SHA-256 Deduplication**: Computes SHA-256 hashes and skips byte-identical duplicates, printing a clear report of skipped files.
3. **Resolution & Format Audit**:
   - Flags low-resolution previews (`max(width, height) < 1000px`) and **warns the user** so they can swap in originals if desired.
   - Applies EXIF orientation (`0x0112`) before calculating `width`, `height`, `orient`, and rendering thumbnails so vertical phone photos never appear sideways.
   - Keeps animated `.gif` files intact (uses the full GIF directly as `thumb` so animation plays on both 3D walls and photo wall, tagged `isGif: true`).
4. **Clean Asset Layout**:
   - Copies originals to `<OutputDir>/photos/full/photo-01.<ext>` (clean ASCII names).
   - Generates `560px` max-edge high-quality bicubic JPEG thumbnails in `<OutputDir>/photos/thumbs/photo-01.jpg` (reuses `full` if GIF or already `<= 560px`).
5. **`file://`-Safe Manifest**:
   - Emits `<OutputDir>/photos/manifest.js` assigning `window.ALBUM_META`, `window.ALBUM_CHAPTERS`, and `window.ALBUM_PHOTOS`. Load it via `<script src="photos/manifest.js"></script>` so double-clicking `index.html` works offline with zero CORS errors.

### Step 2.2 — Visual Narrative Curation (When Storyline / Stage Sorting Is Chosen)

> **Critical Lesson**: Downloaded or exported photos (WeChat, cloud drives, AirDrop batches) often have misleading filenames and `LastWriteTime` values that reflect *export order*, not *chronological order*.

When the user chooses narrative/chronological curation:
1. Inspect the generated `photos/thumbs/*.jpg` in small batches using `read_file` with `ImageOptions.MediaResolution = "low"`.
2. Group photos into **3–6 coherent chapters** (e.g., growth milestones, trip days, wedding ceremony stages) with a chapter `id`, `index`, `name`, and short `sub` description.
3. Assign each photo its real sequential `index`, `chapterId`, and a concise, evocative `caption` (6–14 Chinese characters or short phrase).
4. Re-run `prepare_album_assets.ps1 -OrderJson "<curated-order.json>"` so `photos/full/photo-01..NN`, `photos/thumbs/`, and `photos/manifest.js` are numbered cleanly in final story order.

### Manifest Schema Contract

```js
window.ALBUM_META = {
  title: "相册主标题",
  subtitle: "副标题 · 电子相册",
  theme: "warm-winter",
  count: 56
};
window.ALBUM_CHAPTERS = [
  { id: "ch1", index: 1, name: "第一章名称", sub: "章节简短副标题" }
];
window.ALBUM_PHOTOS = [
  {
    id: "p01",
    index: 1,
    chapterId: "ch1",
    chapterName: "第一章名称",
    caption: "简短照片标题",
    full: "photos/full/photo-01.jpg",
    thumb: "photos/thumbs/photo-01.jpg",
    width: 3072,
    height: 4096,
    orient: "portrait", // "portrait" | "landscape" | "square"
    isGif: false,
    sourceName: "original-filename.jpg"
  }
];
```

---

## Phase 3: Album Architecture & Implementation（构建电子相册）

Before coding, read:
- [references/themes.md](./references/themes.md) — apply the user's selected color palette, paper texture, frame fasteners, room motifs, particle physics, and Web Audio profile.
- [references/architecture-3d-book.md](./references/architecture-3d-book.md) — follow the exact CSS 3D geometry, non-linear leaf fan math, orientation-aware wall Polaroid sizing, 3D orbit/pan/zoom camera rig, and modal/lightbox patterns.

### Core Dual-View Experience (Default Mode)

1. **Primary View — 3D Origami Star-Book**:
   - **Dynamic Spread Count**: Compute `SPREAD_COUNT = Math.ceil(PHOTOS.length / photosPerSpread)` (default `4` per spread = `2` per wall). Build `SPREAD_COUNT + 1` real double-sided leaves (`leaf 0` = hardcover + spread 0 left wall; `leaf k` = spread `k-1` right wall + spread `k` left wall) plus `2` decorative fanned back leaves for lush physical depth.
   - **Spread-to-Chapter Mapping**: Give each spread a room/scene title tied to its photos' chapter, and cycle 4–6 distinct low-profile 3D floor scenes matching the selected theme (never let 3D floor furniture exceed `0.28–0.34` wall height so wall photos remain 100% unobstructed).
   - **Orientation-Aware Wall Frames**: Style each wall slot using `data-orient="portrait|landscape|square"`. Portrait slots use tall frames with `object-position: center 22%` so faces/heads are never cropped!
   - **Direct Interaction**: Clicking any wall photo opens the full-resolution Lightbox at that exact photo; dragging the stage orbits 3D view (`±52°` yaw so either wall can be viewed head-on); wheel/pinch zooms (`0.65×..2.4×`); right-drag / Shift+drag / two-finger drag pans; bottom-right toolbar offers `− / 100% / + / 重置视角` plus double-click reset.
   - **Final Spread CTA**: If the last wall has an open slot (odd count or spare slot), optionally place a styled CTA card (`全部 N 张照片墙 ↗`) alongside the top-right `照片墙 (N)` HUD button.

2. **Secondary View — Full-Screen Opaque Photo Wall Modal**:
   - Must use a **solid opaque background** (`background-color` + `background-image`), never translucent `rgba(...)`, so the 3D book never bleeds through.
   - Supports **Chaptered Masonry** (default) and **Uniform 4:3 Grid**, chapter filter tabs with counts, **Storyline / Reverse / Shuffle** sort, and **Start Slideshow** button.
   - Every masonry `<img>` MUST include explicit `width` and `height` HTML attributes from `manifest.js` to prevent column reflow jumps during lazy loading.

3. **Detail View — Full-Resolution Lightbox**:
   - Loads `photo.full` inside a themed frame with index badge, chapter pill, caption, and original pixel dimensions.
   - Supports **1:1 Zoom toggle**, prev/next arrows, keyboard (`←` / `→` / `Space` slideshow / `Esc` close), touch swipe, auto-play slideshow (`3.2s`), and a scrollable thumbnail filmstrip that auto-scrolls the active frame into view.

4. **Non-Negotiable Technical Guardrails**:
   - **Never** set `opacity < 1`, `filter`, or `overflow: hidden` on `preserve-3d` ancestors (`.book-rig`, `.leaf`, `.corner-stage`, `.room-props`, `.prop`). Clip only on leaf faces (`.wall-face`).
   - **Per-face click gating**: Enable `pointer-events: auto` *only* on the active spread's left wall (`leaf[state] .back`) and right wall (`leaf[state + 1] .front`), or `leaf[0] .front` when closed.
   - **Drag-vs-click guard**: Require `> 6px` pointer travel to enter drag mode and suppress clicks for `260ms` after drag release (`lastDragAt`).
   - **Keyboard isolation**: Lightbox traps `←/→/Space/Esc`; open Photo Wall traps `Esc` and blocks 3D page turns; stage handles `←/→/+/-/0`.
   - **Zero external CDNs**: Inline all CSS/JS/SVG and use local system CJK + hand-drawn font fallbacks so the album renders instantaneously offline.

---

## Phase 4: Local Verification & Incremental Updates（验收与后续加图/换原图）

### Local Browser Verification Checklist

Always verify the generated `index.html` in a real browser (via local preview server or `browser` subagent) at desktop (`1280×800`) and narrow/mobile widths before declaring done:
- **0 console errors** and **0 failed network requests**; every `<img>` loads cleanly (`naturalWidth > 0`).
- **HUD Clearance**: On Cover, Spread 0, and Final Spread, verify top-left fanned leaves clear the brand header and the bottom floor diamond tip clears the bottom room title.
- **No Head Cropping & No Overlap**: Inspect portrait and landscape photos on 3D walls—verify faces are framed cleanly and low-profile 3D props never block photo frames or captions.
- **3D Camera Controls**: Verify drag-orbit, wheel zoom (`100%` → zoomed), and `重置视角` / double-click reset work smoothly without misfiring photo clicks.
- **Wall-to-Lightbox & Modal**: Click a 3D wall photo → verify full-res Lightbox opens; open Photo Wall modal → verify opaque backdrop, chapter filter, grid/masonry toggle, and `Esc` close.

### Handling Incremental Updates ("新增照片 / 穿插排序 / 替换原图")

When the user later adds photos, asks to interleave new photos into existing chapters, or replaces low-res files with full-resolution originals:
1. **Re-scan recursively and re-hash every file** — never assume a previously duplicate filename is still a duplicate after the user swaps files!
2. **Interleave by story context** rather than appending new photos to the end (unless the user explicitly wants "latest at the end"). Visually inspect the newly added thumbnails and insert each into the matching chapter & position.
3. **Preserve existing curated captions** for unchanged photos (match by SHA-256 hash or `sourceName`) so manual refinements aren't lost.
4. **Update `SPREAD_COUNT` dynamically** if total photo count crosses a multiple of `photosPerSpread` (e.g., adding 8 photos adds 2 spreads and 2 leaves seamlessly).
5. **Re-run verification** on the updated album and report the exact before/after photo count, any deduplicated files, and the spread/page mapping of newly interleaved photos.
