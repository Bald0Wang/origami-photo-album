# raw-photos（个人照片放置目录）

把你的个人照片（支持任意层级子文件夹，支持 `.jpg` / `.jpeg` / `.png` / `.webp` / `.gif`）放进这个目录即可。

> **隐私保护提示**：此目录下除本 `README.md` 以外的所有照片均已被 `.gitignore` 自动忽略，执行 `git status` / `git push` 时**不会**上传你的私人照片。

放好照片后，在项目根目录运行预处理脚本生成相册数据：

- **Windows (PowerShell)**：
  ```powershell
  powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\prepare_album_assets.ps1 -SourceDir .\raw-photos -OutputDir .
  ```
- **macOS / Linux (Python 3)**：
  ```bash
  python3 ./scripts/prepare_album.py --source ./raw-photos --output .
  ```

运行完成后，直接双击打开 `index.html` 即可浏览属于你的 3D 立体书电子相册！
