<#
.SYNOPSIS
  Reusable electronic photo album asset pipeline (Windows PowerShell 5.1+).
  Recursively scans a source photo folder, deduplicates by SHA-256, checks low-res files,
  respects EXIF orientation, preserves animated GIFs, generates bicubic JPEG thumbnails,
  and emits a file://-safe photos/manifest.js.

.PARAMETER SourceDir
  Path to the folder containing source photos (scanned recursively).

.PARAMETER OutputDir
  Path to the standalone electronic photo album output folder.

.PARAMETER AlbumTitle
  Album main title written into window.ALBUM_META.

.PARAMETER AlbumSubtitle
  Album subtitle written into window.ALBUM_META.

.PARAMETER Theme
  Theme identifier (e.g. warm-winter, spring-sakura, vintage-darkroom, minimal-gallery).

.PARAMETER ThumbMaxEdge
  Maximum pixel edge for generated JPEG thumbnails (default: 560).

.PARAMETER LowResThreshold
  Warn when max(width, height) is below this pixel size (default: 1000).

.PARAMETER OrderJson
  Optional UTF-8 JSON file defining curated chapters, ordering, and captions:
  {
    "meta": { "title": "...", "subtitle": "...", "theme": "..." },
    "chapters": [ { "id": "ch1", "index": 1, "name": "...", "sub": "..." } ],
    "photos": [
      { "source": "relative/or/filename.jpg", "chapterId": "ch1", "caption": "..." }
    ]
  }
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$SourceDir,

  [Parameter(Mandatory = $true)]
  [string]$OutputDir,

  [string]$AlbumTitle = "时光立体书",
  [string]$AlbumSubtitle = "珍藏每一帧温暖时光",
  [string]$CoverTop = "my memory",
  [string]$CoverMain = "album",
  [string]$Theme = "warm-winter",
  [int]$ThumbMaxEdge = 560,
  [int]$LowResThreshold = 1000,
  [string]$OrderJson = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$supportedExts = @('.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp')

function Get-ExifAppliedImage {
  param([System.Drawing.Image]$Img)
  $orientId = 0x0112
  if ($Img.PropertyIdList -contains $orientId) {
    try {
      $prop = $Img.GetPropertyItem($orientId)
      if ($prop -and $prop.Value -and $prop.Value.Length -ge 2) {
        $val = [BitConverter]::ToUInt16($prop.Value, 0)
        switch ($val) {
          2 { $Img.RotateFlip([System.Drawing.RotateFlipType]::RotateNoneFlipX) }
          3 { $Img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
          4 { $Img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipX) }
          5 { $Img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipX) }
          6 { $Img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
          7 { $Img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipX) }
          8 { $Img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
        }
      }
    } catch { }
  }
  return $Img
}

function Save-JpegThumbnail {
  param(
    [System.Drawing.Image]$SourceImg,
    [string]$DestPath,
    [int]$MaxEdge,
    [long]$Quality = 88
  )
  $w = $SourceImg.Width
  $h = $SourceImg.Height
  $scale = [Math]::Min(1.0, [double]$MaxEdge / [double][Math]::Max($w, $h))
  $tw = [Math]::Max(1, [int][Math]::Round($w * $scale))
  $th = [Math]::Max(1, [int][Math]::Round($h * $scale))

  $bmp = New-Object System.Drawing.Bitmap($tw, $th)
  try {
    $bmp.SetResolution(72, 72)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    try {
      $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $g.InterpolationMode  = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $g.SmoothingMode      = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $g.PixelOffsetMode    = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $g.Clear([System.Drawing.Color]::White)
      $g.DrawImage($SourceImg, 0, 0, $tw, $th)
    } finally {
      $g.Dispose()
    }

    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
      Where-Object { $_.MimeType -eq 'image/jpeg' } | Select-Object -First 1
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
      [System.Drawing.Imaging.Encoder]::Quality, $Quality
    )
    $bmp.Save($DestPath, $jpegCodec, $encParams)
  } finally {
    $bmp.Dispose()
  }
}

function Get-OrientTag {
  param([int]$W, [int]$H)
  if ($H -le 0) { return "square" }
  $ratio = [double]$W / [double]$H
  if ($ratio -lt 0.88) { return "portrait" }
  if ($ratio -gt 1.14) { return "landscape" }
  return "square"
}

$srcFull = (Resolve-Path -LiteralPath $SourceDir).Path.TrimEnd('\', '/')
$photosRoot = Join-Path $OutputDir "photos"
$fullDir = Join-Path $photosRoot "full"
$thumbDir = Join-Path $photosRoot "thumbs"

New-Item -ItemType Directory -Path $fullDir -Force | Out-Null
New-Item -ItemType Directory -Path $thumbDir -Force | Out-Null

# Clean stale generated photo-* files so re-runs stay exact
Get-ChildItem -LiteralPath $fullDir -Filter "photo-*" -File -ErrorAction SilentlyContinue | Remove-Item -Force
Get-ChildItem -LiteralPath $thumbDir -Filter "photo-*" -File -ErrorAction SilentlyContinue | Remove-Item -Force

# 1. Recursive scan + SHA-256 deduplication
$allFiles = Get-ChildItem -LiteralPath $srcFull -Recurse -File |
  Where-Object { $supportedExts -contains $_.Extension.ToLowerInvariant() } |
  Sort-Object FullName

if (-not $allFiles -or $allFiles.Count -eq 0) {
  throw "No supported image files found under: $srcFull"
}

$seenHashes = @{}
$uniqueFiles = New-Object System.Collections.Generic.List[object]
$duplicates = New-Object System.Collections.Generic.List[object]

foreach ($f in $allFiles) {
  $hash = (Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash
  $rel = $f.FullName.Substring($srcFull.Length).TrimStart('\', '/').Replace('\', '/')
  if ($seenHashes.ContainsKey($hash)) {
    $duplicates.Add([pscustomobject]@{ Skipped = $rel; DuplicateOf = $seenHashes[$hash] })
    continue
  }
  $seenHashes[$hash] = $rel
  $uniqueFiles.Add([pscustomobject]@{
    File = $f
    RelPath = $rel
    FileName = $f.Name
    Hash = $hash
    Ext = $f.Extension.ToLowerInvariant()
  })
}

# 2. Load optional curated OrderJson
$chapters = @(
  [pscustomobject]@{ id = "all"; index = 1; name = "全部回忆"; sub = "按时间与画面整理" }
)
$orderedItems = New-Object System.Collections.Generic.List[object]

if ($OrderJson -and (Test-Path -LiteralPath $OrderJson)) {
  $rawJson = [System.IO.File]::ReadAllText((Resolve-Path -LiteralPath $OrderJson).Path, [System.Text.Encoding]::UTF8)
  $cfg = $rawJson | ConvertFrom-Json
  if ($cfg.meta) {
    if ($cfg.meta.title)     { $AlbumTitle = [string]$cfg.meta.title }
    if ($cfg.meta.subtitle)  { $AlbumSubtitle = [string]$cfg.meta.subtitle }
    if ($cfg.meta.coverTop)  { $CoverTop = [string]$cfg.meta.coverTop }
    if ($cfg.meta.coverMain) { $CoverMain = [string]$cfg.meta.coverMain }
    if ($cfg.meta.theme)     { $Theme = [string]$cfg.meta.theme }
  }
  if ($cfg.chapters -and $cfg.chapters.Count -gt 0) {
    $chapters = @($cfg.chapters)
  }

  $byRel = @{}
  $byName = @{}
  $byHash = @{}
  foreach ($u in $uniqueFiles) {
    $byRel[$u.RelPath.ToLowerInvariant()] = $u
    if (-not $byName.ContainsKey($u.FileName.ToLowerInvariant())) {
      $byName[$u.FileName.ToLowerInvariant()] = $u
    }
    $byHash[$u.Hash.ToLowerInvariant()] = $u
  }

  $matchedHashes = @{}
  foreach ($entry in $cfg.photos) {
    $hit = $null
    if ($entry.PSObject.Properties['hash'] -and $entry.hash) {
      $hk = ([string]$entry.hash).ToLowerInvariant()
      if ($byHash.ContainsKey($hk)) { $hit = $byHash[$hk] }
    }
    if (-not $hit -and $entry.PSObject.Properties['source'] -and $entry.source) {
      $sk = ([string]$entry.source).Replace('\', '/').ToLowerInvariant()
      if ($byRel.ContainsKey($sk)) { $hit = $byRel[$sk] }
      elseif ($byName.ContainsKey($sk)) { $hit = $byName[$sk] }
    }
    if ($hit -and -not $matchedHashes.ContainsKey($hit.Hash)) {
      $matchedHashes[$hit.Hash] = $true
      $orderedItems.Add([pscustomobject]@{
        SourceObj = $hit
        ChapterId = if ($entry.PSObject.Properties['chapterId'] -and $entry.chapterId) { [string]$entry.chapterId } else { [string]$chapters[0].id }
        Caption   = if ($entry.PSObject.Properties['caption'] -and $entry.caption) { [string]$entry.caption } else { [System.IO.Path]::GetFileNameWithoutExtension($hit.FileName) }
      })
    }
  }
  # Append any unmatched unique files so none are silently dropped
  foreach ($u in $uniqueFiles) {
    if (-not $matchedHashes.ContainsKey($u.Hash)) {
      $orderedItems.Add([pscustomobject]@{
        SourceObj = $u
        ChapterId = [string]$chapters[$chapters.Count - 1].id
        Caption   = [System.IO.Path]::GetFileNameWithoutExtension($u.FileName)
      })
    }
  }
} else {
  foreach ($u in $uniqueFiles) {
    $orderedItems.Add([pscustomobject]@{
      SourceObj = $u
      ChapterId = "all"
      Caption   = [System.IO.Path]::GetFileNameWithoutExtension($u.FileName)
    })
  }
}

$chapterNameMap = @{}
foreach ($ch in $chapters) {
  $chapterNameMap[[string]$ch.id] = [string]$ch.name
}

# 3. Copy originals, generate thumbnails, inspect resolution
$manifestPhotos = New-Object System.Collections.Generic.List[object]
$lowResWarnings = New-Object System.Collections.Generic.List[object]
$padWidth = if ($orderedItems.Count -ge 100) { 3 } else { 2 }

for ($i = 0; $i -lt $orderedItems.Count; $i++) {
  $item = $orderedItems[$i]
  $srcObj = $item.SourceObj
  $num = $i + 1
  $numStr = $num.ToString("D$padWidth")
  $ext = $srcObj.Ext
  $isGif = ($ext -eq '.gif')

  $fullFileName = "photo-$numStr$ext"
  $fullDest = Join-Path $fullDir $fullFileName
  Copy-Item -LiteralPath $srcObj.File.FullName -Destination $fullDest -Force

  $w = 0; $h = 0
  $thumbRel = "photos/full/$fullFileName"

  if ($isGif) {
    $img = [System.Drawing.Image]::FromFile($srcObj.File.FullName)
    try {
      $w = $img.Width
      $h = $img.Height
    } finally {
      $img.Dispose()
    }
  } else {
    $img = [System.Drawing.Image]::FromFile($srcObj.File.FullName)
    try {
      $null = Get-ExifAppliedImage -Img $img
      $w = $img.Width
      $h = $img.Height
      if ([Math]::Max($w, $h) -gt $ThumbMaxEdge -or $ext -ne '.jpg') {
        $thumbFileName = "photo-$numStr.jpg"
        $thumbDest = Join-Path $thumbDir $thumbFileName
        Save-JpegThumbnail -SourceImg $img -DestPath $thumbDest -MaxEdge $ThumbMaxEdge -Quality 88
        $thumbRel = "photos/thumbs/$thumbFileName"
      }
    } finally {
      $img.Dispose()
    }
  }

  if ([Math]::Max($w, $h) -lt $LowResThreshold -and -not $isGif) {
    $lowResWarnings.Add([pscustomobject]@{ Index = $num; Source = $srcObj.RelPath; Size = "${w}x${h}" })
  }

  $chName = if ($chapterNameMap.ContainsKey($item.ChapterId)) { $chapterNameMap[$item.ChapterId] } else { $item.ChapterId }
  $manifestPhotos.Add([ordered]@{
    id          = "p$numStr"
    index       = $num
    chapterId   = $item.ChapterId
    chapterName = $chName
    caption     = $item.Caption
    full        = "photos/full/$fullFileName"
    thumb       = $thumbRel
    width       = $w
    height      = $h
    orient      = (Get-OrientTag -W $w -H $h)
    isGif       = $isGif
    sourceName  = $srcObj.RelPath
    sha256      = $srcObj.Hash.Substring(0, 12)
  })
}

# 4. Write UTF-8 (no BOM) file://-safe photos/manifest.js
$metaObj = [ordered]@{
  title     = $AlbumTitle
  subtitle  = $AlbumSubtitle
  coverTop  = $CoverTop
  coverMain = $CoverMain
  theme     = $Theme
  count     = $manifestPhotos.Count
}

$jsContent = @(
  "// Auto-generated electronic photo album manifest (file:// safe, zero CORS)",
  "window.ALBUM_META = " + ($metaObj | ConvertTo-Json -Depth 4) + ";",
  "window.ALBUM_CHAPTERS = " + (ConvertTo-Json -InputObject @($chapters) -Depth 4) + ";",
  "window.ALBUM_PHOTOS = " + (ConvertTo-Json -InputObject @($manifestPhotos) -Depth 5) + ";"
) -join "`n"

$manifestPath = Join-Path $photosRoot "manifest.js"
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($manifestPath, $jsContent, $utf8NoBom)

# 5. Summary report
Write-Host "=== Album Asset Preparation Complete ==="
Write-Host "Source       : $srcFull"
Write-Host "Output       : $OutputDir"
Write-Host "Total Scanned: $($allFiles.Count)"
Write-Host "Unique Kept  : $($manifestPhotos.Count)"
Write-Host "Duplicates   : $($duplicates.Count)"
Write-Host "Low-Res (<$LowResThreshold px): $($lowResWarnings.Count)"
Write-Host "Manifest     : $manifestPath"

if ($duplicates.Count -gt 0) {
  Write-Host "`n[Skipped Duplicates]"
  $duplicates | Format-Table -AutoSize | Out-String | Write-Host
}
if ($lowResWarnings.Count -gt 0) {
  Write-Host "`n[Low-Resolution Warnings - consider asking user for originals]"
  $lowResWarnings | Format-Table -AutoSize | Out-String | Write-Host
}
