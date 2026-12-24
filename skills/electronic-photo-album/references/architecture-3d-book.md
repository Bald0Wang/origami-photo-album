# 3D Origami Photo Album Architecture & Engineering Invariants

Battle-tested CSS 3D geometry, camera controls, orientation-aware wall framing, and modal/lightbox patterns for building zero-dependency interactive electronic photo albums.

---

## 1. Responsive Sizing & HUD Safe-Zone Formula

Size the entire 3D star-book from a single CSS custom property `--S` (one square wall edge). Always leave safe padding for the top brand/HUD bar and bottom room title so fanned leaves and the lower floor diamond tip never touch UI controls:

```css
:root {
  --top-safe: 64px;
  --bottom-safe: 84px;
  --side-safe: 60px;
  --S: max(160px, min(
    520px,
    calc((100vw - var(--side-safe) * 2) / 1.66),
    calc((100vh - var(--top-safe) - var(--bottom-safe)) / 1.66),
    calc((100dvh - var(--top-safe) - var(--bottom-safe)) / 1.66)
  ));
}
```

- **Why `/ 1.66` and `max 520px`?** At `1280×800`, `/ 1.48` causes upper-left fanned leaves to touch the top-left brand header and the lower floor corner to crowd the room title. `/ 1.66` maximizes book size while preserving clean visual breathing room on desktop and tablet viewports.

---

## 2. Sacred `preserve-3d` Rules (Never Break These)

1. **No flattening properties on 3D ancestors**: NEVER put `opacity < 1`, `filter`, `backdrop-filter`, `clip-path`, `mix-blend-mode`, or `overflow: hidden` on `.rig-anchor`, `.book-rig`, `#leavesHost`, `#cornersHost`, `.leaf`, `.corner-stage`, `.room-props`, or `.prop`. Any of those silently flattens CSS 3D space to 2D.
2. **Clip only at the leaf surface**: Apply `overflow: hidden` and `backface-visibility: hidden` only on `.wall-face.front` and `.wall-face.back`.
3. **Front/back face separation**: Offset `.wall-face.front` by `translateZ(0.8px)` and `.wall-face.back` by `rotateY(180deg) translateZ(0.8px)` to prevent z-fighting on oblique viewing angles.
4. **3D prop height budget**: Every 3D origami furniture/prop inside `.corner-stage` MUST stay low-profile (`<= 0.28..0.34 * S` height, placed toward the lower/front floor diamond) so upper/mid wall photos (`top: 10%..70%`) are never occluded from default or orbited angles.

---

## 3. Dynamic Leaf Count & Non-Linear Fan Math

For `N` photos and `P` photos per spread (default `P = 4`, i.e., `2` per wall):
- `SPREAD_COUNT = Math.max(1, Math.ceil(N / P))`
- `MAX_SPREAD = SPREAD_COUNT - 1`
- **Leaves array**:
  - `leaf[0]`: `front` = Book Cover, `back` = Spread 0 Left Wall
  - `leaf[k]` (`1 <= k <= SPREAD_COUNT - 1`): `front` = Spread `k-1` Right Wall, `back` = Spread `k` Left Wall
  - `leaf[SPREAD_COUNT]`: `front` = Spread `MAX_SPREAD` Right Wall, `back` = Decorative back sketch
  - Plus `2` decorative `extra: true` leaves behind the book for a thick, tactile accordion fan silhouette.

### Non-Linear Accordion Fan Formula

For thick albums (10–25+ spreads), linear `dist * 10°` wraps past `180°` and causes z-fighting. Use a two-slope non-linear fan function:

```js
// Keeps 3 nearest leaves lushly spaced (10° each) and compresses deeper leaves smoothly
function fanOffset(dist, totalLeaves) {
  if (dist <= 3) return dist * 10;
  // Cap total spread beyond dist 3 inside ~32° regardless of book thickness
  const step = Math.min(3.1, 32 / Math.max(1, totalLeaves - 4));
  return 30 + (dist - 3) * step;
}

function targetAngles(st) {
  if (st === -1) return leafEls.map(() => 0); // closed hardcover
  return leafEls.map((_, i) => {
    if (i <= st) return -135 - fanOffset(st - i, leafEls.length);
    return -45 + fanOffset(i - (st + 1), leafEls.length);
  });
}

function targetZOffsets(st) {
  // Subtle physical stack thickness when closed; zero when fanned open
  return st === -1 ? leafEls.map((_, i) => 2 - i * 1.2) : leafEls.map(() => 0);
}

function targetRigPose(st) {
  const S = readS();
  const narrow = window.innerWidth <= 560;
  if (st === -1) return { x: -S * 0.50, y: S * 0.01, rx: -8, ry: narrow ? 9 : 12 };
  return { x: -S * 0.02, y: -S * 0.185, rx: -24, ry: -4 };
}
```

### Clean Page-Turn Choreography
1. Fold the outgoing room's `.corner-stage` flat first (`250ms` via `.folding-out` CSS transition) before swinging leaves—zero prop clipping through turning pages.
2. Animate leaves with subtle paper-bounce easing (`paperBounce`), giving trailing leaves a `40ms` physical inertia lag behind the hero turning leaf.
3. Unfold the incoming `.corner-stage` once animation progress reaches `t >= 0.56` (after the turning leaf clears the center).

---

## 4. Per-Face 3D Clickability Gating

In CSS 3D, transparent or backface-hidden leaves can still intercept mouse clicks if `pointer-events` is left on. Gate `pointer-events` per face inside `applyLeafTransforms(angles, zs, st)`:

```js
if (st === -1) {
  el.style.pointerEvents = i === 0 ? 'auto' : 'none';
  frontFace.style.pointerEvents = i === 0 ? 'auto' : 'none';
  backFace.style.pointerEvents = 'none';
} else if (i === st) {
  // Active Left Wall is leaf[st].back
  el.style.pointerEvents = 'auto';
  frontFace.style.pointerEvents = 'none';
  backFace.style.pointerEvents = 'auto';
} else if (i === st + 1) {
  // Active Right Wall is leaf[st + 1].front
  el.style.pointerEvents = 'auto';
  frontFace.style.pointerEvents = 'auto';
  backFace.style.pointerEvents = 'none';
} else {
  el.style.pointerEvents = 'none';
  frontFace.style.pointerEvents = 'none';
  backFace.style.pointerEvents = 'none';
}
```

---

## 5. Orientation-Aware Wall Photo Framing (Zero Head Cropping)

Place `.wall-polaroids` in the unobstructed upper-mid wall band (`top: 10%; left: 4%; right: 4%; bottom: 30%`) with a 2-column single-row grid (or 2×2 grid if the user chose high-density mode):

```css
.wall-polaroids {
  position: absolute; top: 10%; left: 4%; right: 4%; bottom: 30%;
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: 1fr; align-items: center; justify-items: center;
  gap: 4.5%; padding: 2%; z-index: 3; pointer-events: inherit;
}
.wall-polaroid {
  position: relative; display: flex; flex-direction: column;
  width: 92%; height: 92%; min-width: 0; min-height: 0;
  padding: 4% 4% 12.5%;
  cursor: pointer; pointer-events: auto;
  transform: rotate(var(--tilt, 0deg));
}
.wall-polaroid[data-orient="portrait"] { width: 90%; height: 95%; }
.wall-polaroid[data-orient="portrait"] img { object-fit: cover; object-position: center 22%; }
.wall-polaroid[data-orient="landscape"] { width: 98%; height: auto; aspect-ratio: 1.05 / 1; max-height: 82%; padding: 4% 4% 15%; }
.wall-polaroid[data-orient="landscape"] img { object-fit: cover; object-position: center; }
.wall-polaroid[data-orient="square"] { width: 94%; height: auto; aspect-ratio: 0.90 / 1; max-height: 88%; padding: 4% 4% 14%; }
```

- **Why `object-position: center 22%` on portraits?** Standard `center` crops foreheads on standing/portrait photos; `22%` preserves faces and upper subjects reliably.
- **Flat wall garlands**: Keep any decorative top banner/string lights within the top `8%` of the wall SVG so they never overlap the top of the Polaroid tape/frames.

---

## 6. Unified Damped 3D Camera Rig (Orbit, Pan & Cursor-Centered Zoom)

Compose base pose + camera offsets in a single `transform` string driven by a damped `requestAnimationFrame` loop (`k = 0.14`, or `0.35` when `prefers-reduced-motion`):

```js
bookRig.style.transform =
  `translate3d(${(pose.x + curPanX).toFixed(2)}px, ${(pose.y + curPanY).toFixed(2)}px, 0) ` +
  `scale3d(${curZoom.toFixed(4)}, ${curZoom.toFixed(4)}, ${curZoom.toFixed(4)}) ` +
  `rotateX(${(pose.rx + curOrbitX).toFixed(2)}deg) ` +
  `rotateY(${(pose.ry + curOrbitY).toFixed(2)}deg)`;
```

### Interaction Mapping
- **Left-drag on `#stage`**: Orbit camera (`yaw ±52°`, `pitch -24°..+26°` when open; `±30° / ±18°` on cover). `±52°` yaw lets the viewer swing either the left (`-135°`) or right (`-45°`) wall nearly straight-on!
- **Wheel (`{ passive: false }`) / Two-finger pinch**: Exponential smooth zoom clamped to `[0.65, 2.4]`, anchored toward cursor coordinates `(e.clientX - cx, e.clientY - cy)` when zooming in, and gently re-centering pan when zooming back near `1.0`.
- **Right-drag / Middle-drag / Shift+drag / Two-finger move**: Pan (`clampPan` bound to `±readS() * 0.78 * targetZoom`). Suppress `contextmenu` on `#stage` when modals are closed.
- **Drag-vs-Click Protection**: Enter drag mode only when pointer travel exceeds `6px`; record `lastDragAt = performance.now()` on pointer release; ignore clicks on `.wall-polaroid`, `.wall-polaroid-cta`, and cover leaf if `performance.now() - lastDragAt < 260`.
- **Reset**: Double-click empty stage, press `0`, click `100%` or `重置视角`, or turn a page (page turns smoothly damp orbit/pan back to zero).

---

## 7. Opaque Photo Wall Modal, Lightbox & Keyboard Isolation

1. **Opaque Modal Backdrop**: Set `#galleryModal` with an explicit solid `background-color` + opaque `background-image` gradient (`z-index: 80`), never translucent `rgba(..., 0.95)`, so the 3D book behind it never ghosts through.
2. **Zero-Jump Masonry**: Always emit `width="${p.width}" height="${p.height}"` on masonry `<img loading="lazy">` elements so CSS `column-count` reserves exact aspect ratios before images finish decoding.
3. **Lightbox (`z-index: 100`)**:
   - Always load `p.full` (never `p.thumb`) in `.lb-img`.
   - Toggle `.lb-stage.zoomed` for 1:1 native pixel inspection (`overflow: auto; cursor: zoom-out`).
   - Scroll the active `.lb-thumb.active` smoothly into view (`scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })`).
   - Support touch horizontal swipe (`|dx| > 48px`) on mobile.
4. **Strict Keyboard Layering**:
   ```js
   if (lightboxOpen) { /* Esc, ArrowLeft, ArrowRight, Space (slideshow) */ return; }
   if (galleryOpen)  { /* Esc only — block 3D page turns! */ return; }
   /* Stage: ArrowLeft, ArrowRight, +, -, 0, Enter/Space on cover */
   ```

---

## 8. Common Pitfalls Checklist

| Pitfall | Root Cause | Fix |
| :--- | :--- | :--- |
| `file://` shows empty album | `fetch('photos/manifest.json')` blocked by CORS | Emit `photos/manifest.js` assigning `window.ALBUM_*` and load via `<script>` |
| Wrong chronological order | Trusted filename export dates (WeChat/cloud) | Visually inspect low-res thumbnails and sort by actual narrative/stage |
| Portrait heads cut off | Landscape-only cells or `object-position: center` | Use `data-orient` per photo + `object-position: center 22%` on portraits |
| Missing subfolder photos | Non-recursive file scan | Always scan recursively (`-Recurse`) and SHA-256 deduplicate |
| Rotated vertical phone photos | Thumbnail generator ignored EXIF tag `0x0112` | Apply EXIF `RotateFlip` before measuring dimensions & saving thumbs |
| 3D props cover wall photos | Furniture taller than `0.35 * S` | Keep floor furniture `<= 0.28..0.34 * S` toward lower/front floor |
| Translucent modal bleed-through | `rgba(...)` background on modal | Solid opaque `background-color` + `background-image` |
| Dragging triggers photo click | Click fires right after `pointerup` | `> 6px` drag threshold + `260ms` `lastDragAt` guard |
