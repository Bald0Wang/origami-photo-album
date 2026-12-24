# Electronic Photo Album Theme Presets & Style Axes

Use this reference during **Phase 1** (to present concrete visual options to the user) and **Phase 3** (to apply coherent CSS tokens, frames, 3D room motifs, Canvas particles, and Web Audio soundscapes).

---

## 1. Curated Theme Presets（7 套可直接选用的整体风格）

### Theme 1: `warm-winter` — 手绘暖冬立体书（经典默认）
- **Best for**: 宝宝成长、家庭年度回忆、冬日纪念、温馨生活记录
- **Palette**:
  - `--bg-radial`: `#fdfbf6 → #f7f3e9 → #ede6d6` (warm cream watercolor paper + subtle SVG fractalNoise grain)
  - `--ink`: `#244e3d` (deep pine ink), `--ink-2`: `#4c7262`
  - `--paper`: `#fbf7ee`, `--paper-2`: `#f4ecdc`
  - `--accent`: `#d45f50` (warm berry red), `--accent-2`: `#eab84d` (honey gold)
- **Typography**: Hand-drawn cursive (`"Segoe Script","Bradley Hand","KaiTi"`) for brand/cover + `"KaiTi","STKaiti"` for room titles & captions.
- **Photo Frames**: White Polaroids tilted `±2.4°` with alternating sage/berry/gold semi-transparent washi tape & pushpins; top walls carry flat hand-drawn fairy-light/bunting strings.
- **Low-Profile 3D Room Props**: Mini fireplace & hearth rug, tiny cottage facade, cozy armchair & tea table, wooden cradle/rocking horse, pine tree & gift boxes, floor lamp & plant pots (all height `<= 0.30..0.34`).
- **Ambient Particles (`<canvas>`)**: Soft white paper-dot snowflakes + 6-point pine-ink asterisk crystals with cycleable density (`小雪 / 大雪 / 微雪 / 静雪`).
- **Web Audio Soundscape**: 76 BPM major-key Music Box (sine + 2× overtone chimes + warm triangle lowpass pad + 2s convolution reverb).

---

### Theme 2: `spring-sakura` — 春日樱花手账
- **Best for**: 春游踏青、闺蜜/情侣日常、校园/毕业回忆、亲子野餐
- **Palette**:
  - `--bg-radial`: `#fffaf9 → #fdf1ef → #f5e2de` (soft warm washi blush)
  - `--ink`: `#4a3b42` (warm plum-charcoal), `--ink-2`: `#8a6d78`
  - `--paper`: `#fffdfb`, `--paper-2`: `#faecea`
  - `--accent`: `#e27d96` (sakura pink), `--accent-2`: `#7fa68a` (matcha sage)
- **Typography**: Soft brush/kaiti (`"KaiTi","STKaiti","Songti SC"`) paired with rounded serif accents.
- **Photo Frames**: Deckled/scalloped cream scrapbook cards pinned with pastel floral washi tape and tiny gold corner stickers; faint petal garlands at top edge.
- **Low-Profile 3D Room Props**: Tatami tea mat & matcha bowls, picnic basket & gingham blanket, bonsai sakura pot, wooden park bench, paper lantern, origami cranes.
- **Ambient Particles (`<canvas>`)**: 5-petal curved sakura blossoms gently tumbling with sinusoidal horizontal wind drift (`花吹雪 / 微风 / 落樱`).
- **Web Audio Soundscape**: 72 BPM pentatonic (C-D-E-G-A) Japanese koto/wind-chime pluck (fast exponential attack + shimmering harmonic decay).

---

### Theme 3: `vintage-darkroom` — 复古胶片暗房
- **Best for**: 街头摄影、胶片旅拍、城市夜景、音乐现场、文艺个人影集
- **Palette**:
  - `--bg-radial`: `#26211e → #1b1715 → #120f0e` (warm charcoal-walnut darkroom)
  - `--ink`: `#ece2d0` (warm ivory paper ink), `--ink-2`: `#a69884`
  - `--paper`: `#2c2622`, `--paper-2`: `#221d1a`
  - `--accent`: `#d97943` (amber safelight orange), `--accent-2`: `#c7a76c` (aged brass)
- **Typography**: Typewriter monospace (`"Courier New","Consolas"`) for frame numbers (`EXP 01A`) + Songti/Serif (`"Songti SC","SimSun","Georgia"`) for titles.
- **Photo Frames**: 35mm film-strip borders (top/bottom sprocket holes + amber frame index stamps like `36A`) or warm cream mat prints on dark charcoal walls; subtle vignette and film-grain overlay.
- **Low-Profile 3D Room Props**: Vintage rangefinder camera on desk, film canister row, glowing amber safelight lamp, contact-sheet loupe, stacked vinyl records, typewriter.
- **Ambient Particles (`<canvas>`)**: Slow warm floating projector dust motes & gentle bokeh embers (`暗房微尘 / 放映光斑 / 静谧`).
- **Web Audio Soundscape**: 66 BPM warm Lo-Fi electric piano chords (detuned Rhodes-style sine+triangle through 700Hz lowpass + faint vinyl warmth).

---

### Theme 4: `minimal-gallery` — 极简美术馆白墙
- **Best for**: 摄影作品集、建筑/风光画册、高端个人档案、婚礼精修展
- **Palette**:
  - `--bg-radial`: `#ffffff → #f7f6f3 → #eceae4` (museum plaster white)
  - `--ink`: `#1e1e1c` (gallery charcoal), `--ink-2`: `#73716b`
  - `--paper`: `#fcfbf9`, `--paper-2`: `#f2f0eb`
  - `--accent`: `#8c6d46` (warm bronze plaque), `--accent-2`: `#333330`
- **Typography**: Clean editorial serif (`"Georgia","Songti SC","Noto Serif SC"`) for titles + crisp sans (`"Inter","PingFang SC","Microsoft YaHei"`) for metadata plaques.
- **Photo Frames**: Zero tilt (`0deg` precision alignment!), crisp thin charcoal/oak outer border with generous museum mat padding and a tiny museum wall plaque below (`No. 01 · Title`). No washi tape.
- **Low-Profile 3D Room Props**: Minimalist oak gallery bench, white plinth with geometric sculpture, potted olive tree, subtle floor track-light pool (clean geometric silhouette).
- **Ambient Particles (`<canvas>`)**: Optional ultra-subtle sunlit air motes (off by default in gallery mode unless user wants particles).
- **Web Audio Soundscape**: 58 BPM slow spacious ambient piano / sustained fifths pad with long airy reverb.

---

### Theme 5: `storybook-nursery` — 童趣绘本成长记
- **Best for**: 婴幼儿成长相册、满月/百天/周岁纪念、萌宠成长日记
- **Palette**:
  - `--bg-radial`: `#fffdf5 → #faf4e1 → #f0e6cc` (warm butter-cream storybook)
  - `--ink`: `#3c4a5e` (soft slate navy), `--ink-2`: `#6f7f94`
  - `--paper`: `#fffef9`, `--paper-2`: `#f6eed9`
  - `--accent`: `#f0806c` (coral peach), `--accent-2`: `#f2c45a` (sunshine yellow) + `#7ec4b6` (mint)
- **Typography**: Friendly rounded CJK + hand-lettered numbers (`"KaiTi","PingFang SC","Microsoft YaHei"`).
- **Photo Frames**: Soft-rounded Polaroids with pastel bunting pennants across the top wall, star/cloud stickers, and milestone chapter badges (`01 初遇瞬间`, `02 温暖日常`…).
- **Low-Profile 3D Room Props**: Wooden baby crib, rocking horse, pastel ABC building blocks, toy train, plush bear on play mat, crescent moon nightlight.
- **Ambient Particles (`<canvas>`)**: Twinkling golden paper stars & floating soap bubbles (`星光泡泡 / 梦境微星 / 静夜`).
- **Web Audio Soundscape**: 70 BPM gentle celesta lullaby (pure high-octave bell tones + soft bass cradle pulse).

---

### Theme 6: `summer-coastal` — 仲夏海岛明信片
- **Best for**: 海边/海岛旅行、夏日公路片、毕业旅行、户外探险
- **Palette**:
  - `--bg-radial`: `#fdfcf8 → #f5efe2 → #e4ebe9` (sun-bleached sand & seafoam)
  - `--ink`: `#1e4959` (deep ocean teal), `--ink-2`: `#55808f`
  - `--paper`: `#fffdf7`, `--paper-2`: `#eef5f4`
  - `--accent`: `#e06b50` (terracotta sunset), `--accent-2`: `#3b9ab2` (cerulean wave)
- **Typography**: Clean coastal sans + airmail stamp monospace (`"Trebuchet MS","PingFang SC","Microsoft YaHei"`).
- **Photo Frames**: Postcard-style white borders with subtle red/blue airmail corner stripes and circular ink postmark stamps (`POST · #01`).
- **Low-Profile 3D Room Props**: Striped beach umbrella & lounge chair, tiny lighthouse, woven picnic rug & seashells, surfboard rack, retro suitcase with travel stickers, palm pot.
- **Ambient Particles (`<canvas>`)**: Sunlit shimmering sea-spray sparkles & drifting clouds/seagull flecks (`日光海风 / 盛夏微芒`).
- **Web Audio Soundscape**: 82 BPM breezy kalimba / marimba arpeggios in Lydian/Major tuning with subtle warm wave-like filtered noise swell.

---

### Theme 7: `botanical-wedding` — 浪漫花房婚礼
- **Best for**: 婚礼纪实、婚纱照、纪念日相册、浪漫情侣手账
- **Palette**:
  - `--bg-radial`: `#fcfbf7 → #f6f2e9 → #ebe4d5` (ivory linen)
  - `--ink`: `#3f4d42` (deep eucalyptus olive), `--ink-2`: `#758577`
  - `--paper`: `#fffefb`, `--paper-2`: `#f4efe4`
  - `--accent`: `#c59d5f` (champagne gold), `--accent-2`: `#d8a6a6` (dusty rose)
- **Typography**: Refined serif (`"Georgia","Songti SC","STKaiti"`) with generous letter-spacing (`0.14em`).
- **Photo Frames**: Double-line champagne-gold hairline frames on textured ivory cardstock, accented with delicate SVG botanical leaf sprigs at corners.
- **Low-Profile 3D Room Props**: Floral arch silhouette (low-profile, tucked left/right edges), tiered mini cake table, champagne flute tray, botanical greenhouse planter, ring pillow, string-light floor lanterns.
- **Ambient Particles (`<canvas>`)**: Soft golden fireflies / bokeh light orbs drifting gently upward (`暖金星火 / 花房晨光`).
- **Web Audio Soundscape**: 68 BPM warm harp arpeggios + lush string-like triangle pad in F major.

---

## 2. Mix-and-Match Style Axes（自由组合微调项）

If a user wants custom tweaks beyond the 7 presets, compose along these 5 orthogonal axes:

| Axis | Options | Implementation Lever |
| :--- | :--- | :--- |
| **Color Polarity** | Warm Cream Paper / Crisp Gallery White / Darkroom Charcoal / Pastel Washi | `:root` tokens + `.bg` radial gradient + `#galleryModal` opaque background |
| **Photo Frame Style** | Polaroid + Washi Tape / Museum Mat + Plaque / 35mm Film Sprockets / Airmail Postcard / Gold Hairline | `.wall-polaroid` & `.polaroid-card` CSS pseudo-elements & padding |
| **Tilt & Alignment** | Hand-pinned playful (`±2.4°`) vs. Editorial grid (`0°`) | `getTilt()` amplitude (`2.4` vs `0`) |
| **3D Scene Props** | Full theme-matched origami props / Minimal rug + plant only / Pure photo gallery (no floor props) | `buildRoomProps(spreadIdx)` + floor SVG |
| **Atmosphere** | Snow / Sakura Petals / Dust Motes / Fireflies / Bubbles / Off | Canvas particle renderer + optional topbar weather/atmosphere cycle button |
