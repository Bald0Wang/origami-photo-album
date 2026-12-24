# Origami Photo Album · 3D 折纸立体书电子相册

一个**零依赖、纯静态、隐私安全**的 3D 折纸立体书 + 全屏策展照片墙电子相册模板，并内置完整的 **AI Agent Skill（`skills/electronic-photo-album`）**。

适合制作：**宝宝成长记录、旅行游记、婚礼/情侣纪念册、家庭年度回忆、毕业纪念、萌宠日记、摄影作品集**等任意主题电子相册。

<p align="center">
  <img src="docs/assets/preview.gif" alt="Origami Photo Album 3D 折纸立体书动态预览" width="760" />
</p>

> 🎬 **完整配音介绍视频（含 Edge TTS 旁白、八音盒背景音乐与隐私打码）**：[点击查看或下载 `docs/assets/intro-showcase.mp4`](docs/assets/intro-showcase.mp4)

---

## 🖼️ 效果预览

### 1. 内置 6 套视觉主题（开箱即用 · 纯手绘 SVG 示例插画）

![六套视觉主题预览：手绘暖冬、春日樱花、复古暗房、海岛明信片](docs/assets/themes-collage.jpg)

| 封面与立体书开箱 | 全屏章节照片墙 |
| :---: | :---: |
| ![内置示例封面](docs/assets/demo-cover.png) | ![内置示例照片墙](docs/assets/demo-wall.png) |

### 2. 真实相册案例展示（人物隐私已做打码保护）

| 立体书跨页（已打码） | 暖阳早教页（横竖自适应拍立得） | 全屏成长手账照片墙 |
| :---: | :---: | :---: |
| ![实拍案例跨页（已打码）](docs/assets/case-spread-0.jpg) | ![实拍案例早教页](docs/assets/case-spread-7.jpg) | ![实拍案例全屏照片墙](docs/assets/case-photo-wall.jpg) |

---

## ✨ 核心特性

- **3D 折纸立体书舞台**：纯 CSS 3D 翻页立体书，自动根据照片数量动态计算页数（每面墙 2 张大尺寸横竖图自适应拍立得，竖图智能保护人物头部不裁切），搭配低矮 3D 折纸小屋场景。
- **自由 3D 视角控制**：左键拖拽 3D 旋转（可正面端详左右任意一面墙）、滚轮/双指缩放（65%–240%）、右键或 `Shift`+拖拽平移、双击或按 `0` 重置视角。
- **双视图无缝切换**：
  - **立体书视图**：点击墙上任意照片直达高清原图灯箱。
  - **全屏照片墙**：支持按章节分组的瀑布流手账 / 整齐网格、章节筛选、正序/倒序/随机排序。
  - **原图灯箱与幻灯片**：1:1 放大、键盘（`←` `→` `Space` `Esc`）与滑动切换、底部胶片缩略图条、自动放映。
- **6 套内置风格一键切换**：`手绘暖冬` / `春日樱花` / `复古暗房` / `美术馆白墙` / `海岛明信片` / `花房婚礼`，并配匹配主题的 Canvas 动态粒子与 Web Audio 八音盒配乐（默认静音）。
- **零外部依赖、双击即开**：采用 `photos/manifest.js` 机制规避本地 `file://` 跨域限制，既可本地直接双击 `index.html`，也可局域网或静态托管访问。
- **隐私优先（`.gitignore` 隔离个人照片）**：仓库仅包含纯手绘 SVG 示例插画，所有私人照片与个人文案清单默认处于 `.gitignore` 中，绝不会误传到 GitHub。

---

## 🚀 方式一：使用内置 AI Skill 让 AI 帮你定制专属相册（推荐）

本仓库内置了通用电子相册 Skill：[skills/electronic-photo-album/](skills/electronic-photo-album/)，支持 **Antigravity、Claude Code、Codex** 等兼容 `SKILL.md` 的 AI 编程助手。

使用 Skill 的优势：AI 会**先让你挑选视觉风格、排布密度、排序方式与动态氛围**，再自动帮你**递归扫描照片、SHA-256 去重、识别低清预览图、看图按故事线划分章节并写好简短标题**，最后生成完全属于你的定制相册。

### 1. 安装 Skill

**全局安装（所有项目可用）**：

- **Antigravity（Windows）**：将 `skills/electronic-photo-album` 复制到：
  ```text
  C:\Users\<你的用户名>\.gemini\config\skills\electronic-photo-album
  ```
- **Antigravity（macOS / Linux）**：复制到：
  ```text
  ~/.gemini/config/skills/electronic-photo-album
  ```
- **其他 Agent（项目级）**：复制到你工作区的 `.agents/skills/electronic-photo-album` 或 `.claude/skills/electronic-photo-album`。

### 2. 一句话唤起

在新对话中直接告诉 AI（无需写代码）：

> 「用 `electronic-photo-album` skill，帮我把 `D:\Photos\我的旅行照片` 做成一个电子相册，先让我选一下风格。」

AI 会依次为你提供选择：
1. **视觉主题风格**：手绘暖冬 / 春日樱花手账 / 复古胶片暗房 / 极简美术馆白墙 / 童趣绘本成长记 / 仲夏海岛明信片 / 浪漫花房婚礼（支持自由混搭）
2. **呈现形态**：3D 立体书 + 全屏照片墙 / 高密度 3D 书（80+ 照片）/ 纯 2D 策展照片墙
3. **排序与叙事方式**：看图智能编排故事线与章节标题 / 按拍摄时间 / 按文件夹分组 / 自定义大纲
4. **氛围与音效**：主题动态粒子 + 可开关程序化配乐 / 仅粒子 / 纯净静态 / 自备本地音乐

---

## 🛠️ 方式二：克隆仓库，3 分钟做成自己的电子相册

如果你不想配置 Skill，直接克隆本项目也能快速拥有自己的 3D 电子相册。

### 极速零配置体验（浏览器内直接导入）

1. 克隆仓库并直接双击打开 `index.html`（默认展示 16 张内置手绘 SVG 插画示例）。
2. 点击右上角 **「导入照片」**，在弹窗中选中你电脑里的照片（支持多选），即可**纯浏览器本地预览**（照片不会上传到任何服务器）。
3. 点击右上角 **「风格」** 按钮可实时切换 6 套主题配色与粒子氛围。

### 持久化制作自己的离线相册（支持任意数量照片 + 自动生成缩略图）

#### 第 1 步：克隆仓库

```bash
git clone https://github.com/Bald0Wang/origami-photo-album.git
cd origami-photo-album
```

#### 第 2 步：放入你的照片

把你的照片（支持子文件夹嵌套，支持 JPG / PNG / WebP / GIF）放进 `raw-photos/` 目录。

> 不用担心隐私：`raw-photos/*`、`photos/full/`、`photos/thumbs/`、`photos/manifest.js`、`order.json` 均已在 `.gitignore` 中被忽略。

#### 第 3 步：一键预处理（自动去重 + 矫正旋转 + 生成缩略图 + 生成清单）

- **Windows（PowerShell，无需安装额外环境）**：
  ```powershell
  powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\prepare_album_assets.ps1 `
    -SourceDir .\raw-photos `
    -OutputDir . `
    -AlbumTitle "我的时光立体书" `
    -AlbumSubtitle "珍藏每一帧温暖时光" `
    -Theme "warm-winter"
  ```

- **macOS / Linux（Python 3，建议安装 Pillow 以启用缩略图压缩与 EXIF 自动旋转：`pip install pillow`）**：
  ```bash
  python3 ./scripts/prepare_album.py \
    --source ./raw-photos \
    --output . \
    --title "我的时光立体书" \
    --subtitle "珍藏每一帧温暖时光" \
    --theme warm-winter
  ```

可选 `--theme` / `-Theme` 参数：
- `warm-winter`（手绘暖冬）
- `spring-sakura`（春日樱花）
- `vintage-darkroom`（复古暗房）
- `minimal-gallery`（极简美术馆）
- `summer-coastal`（海岛明信片）
- `botanical-wedding`（花房婚礼）

#### 第 4 步（可选）：自定义章节、顺序与每张照片标题

复制 `order.example.json` 为 `order.json`（已被 `.gitignore` 忽略），按示例编辑章节与每张照片的 `caption`，再传入 `-OrderJson .\order.json`（Windows）或 `--order-json ./order.json`（macOS/Linux）重新运行脚本即可。

#### 第 5 步：打开欣赏

直接双击 `index.html` 即可离线浏览！如果需要给同局域网里的手机/平板看，可在项目目录运行：

```bash
python3 -m http.server 8080
```

然后用浏览器打开 `http://<你的本机IP>:8080`。

---

## 🔒 隐私与目录说明

```text
origami-photo-album/
├── docs/
│   └── assets/                     # README 展示图片、GIF 预览与脱敏介绍视频
├── index.html                      # 3D 立体书 + 照片墙 + 灯箱 + 6 套主题 + 本地选图
├── .gitignore                      # 严格忽略所有私人照片、缩略图与个人清单
├── raw-photos/                     # 放置你的原始照片（除 README.md 外全部 gitignore）
├── photos/
│   ├── demo-manifest.js            # 内置 16 张纯 SVG 示例插画（不含真实照片）
│   ├── manifest.example.js         # manifest 数据结构参考
│   ├── full/                       # [gitignored] 脚本生成的原图
│   ├── thumbs/                     # [gitignored] 脚本生成的 560px 缩略图
│   └── manifest.js                 # [gitignored] 脚本生成的个人相册清单
├── order.example.json              # 自定义章节与文案配置模板
├── scripts/
│   ├── prepare_album_assets.ps1    # Windows 一键预处理脚本
│   └── prepare_album.py            # macOS / Linux 跨平台预处理脚本
└── skills/
    └── electronic-photo-album/     # 可直接安装的通用电子相册 AI Skill
```

---

## 📄 License

[MIT License](LICENSE)
