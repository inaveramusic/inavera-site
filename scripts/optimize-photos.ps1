$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$sourceDirectory = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\src\assets\photos'))
$optimizedDirectory = Join-Path $sourceDirectory 'optimized'
$maxDimension = 2400
$jpegEncoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' } |
  Select-Object -First 1
$qualityParameter = [System.Drawing.Imaging.EncoderParameter]::new(
  [System.Drawing.Imaging.Encoder]::Quality,
  [long]84
)
$encoderParameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
$encoderParameters.Param[0] = $qualityParameter

New-Item -ItemType Directory -Force -Path $optimizedDirectory | Out-Null

$photos = Get-ChildItem -LiteralPath $sourceDirectory -File |
  Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp|avif)$' } |
  Sort-Object Name

foreach ($photo in $photos) {
  $destination = Join-Path $optimizedDirectory $photo.Name

  if ($photo.Extension -notmatch '^\.(jpg|jpeg|png)$') {
    Copy-Item -LiteralPath $photo.FullName -Destination $destination -Force
    continue
  }

  $sourceImage = [System.Drawing.Image]::FromFile($photo.FullName)
  $bitmap = $null
  $graphics = $null

  try {
    if ($sourceImage.PropertyIdList -contains 274) {
      $orientation = [BitConverter]::ToUInt16($sourceImage.GetPropertyItem(274).Value, 0)
      $rotation = switch ($orientation) {
        2 { [System.Drawing.RotateFlipType]::RotateNoneFlipX }
        3 { [System.Drawing.RotateFlipType]::Rotate180FlipNone }
        4 { [System.Drawing.RotateFlipType]::Rotate180FlipX }
        5 { [System.Drawing.RotateFlipType]::Rotate90FlipX }
        6 { [System.Drawing.RotateFlipType]::Rotate90FlipNone }
        7 { [System.Drawing.RotateFlipType]::Rotate270FlipX }
        8 { [System.Drawing.RotateFlipType]::Rotate270FlipNone }
        default { $null }
      }

      if ($null -ne $rotation) {
        $sourceImage.RotateFlip($rotation)
      }
    }

    $longestSide = [double][Math]::Max($sourceImage.Width, $sourceImage.Height)
    $scale = [Math]::Min([double]1, [double]$maxDimension / $longestSide)
    $width = [Math]::Max(1, [int][Math]::Round($sourceImage.Width * $scale))
    $height = [Math]::Max(1, [int][Math]::Round($sourceImage.Height * $scale))
    $pixelFormat = if ($photo.Extension -match '^\.(jpg|jpeg)$') {
      [System.Drawing.Imaging.PixelFormat]::Format24bppRgb
    } else {
      [System.Drawing.Imaging.PixelFormat]::Format32bppArgb
    }
    $bitmap = [System.Drawing.Bitmap]::new($width, $height, $pixelFormat)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.DrawImage($sourceImage, 0, 0, $width, $height)

    if ($photo.Extension -match '^\.(jpg|jpeg)$') {
      $bitmap.Save($destination, $jpegEncoder, $encoderParameters)
    } else {
      $bitmap.Save($destination, [System.Drawing.Imaging.ImageFormat]::Png)
    }

    Write-Output "$($photo.Name): $([Math]::Round($photo.Length / 1MB, 2)) MB -> $([Math]::Round((Get-Item $destination).Length / 1MB, 2)) MB"
  } finally {
    if ($null -ne $graphics) {
      $graphics.Dispose()
    }
    if ($null -ne $bitmap) {
      $bitmap.Dispose()
    }
    $sourceImage.Dispose()
  }
}
