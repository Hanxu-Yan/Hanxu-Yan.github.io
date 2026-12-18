#!/bin/sh
# Optional one-time WebP export. Keep original photos and figures for future exports.
set -eu
cd "$(dirname "$0")/../public/images"
mkdir -p thumbs
cwebp -quiet -m 6 -q 89 -resize 108 0 header-panda.png -o thumbs/header-panda.webp
cwebp -quiet -m 6 -q 82 -resize 456 0 hanxu-photo.jpg -o thumbs/hanxu-photo.webp
for image in publications/*.png; do
  name=$(basename "$image" .png)
  cwebp -quiet -m 6 -q 85 -sharp_yuv -resize 600 0 "$image" -o "thumbs/$name.webp"
done
