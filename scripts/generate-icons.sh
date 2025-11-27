#!/usr/bin/env bash
set -euo pipefail

# Generate PNG icons from the SVG sources.
# Requires `rsvg-convert` (librsvg) or `convert` (ImageMagick) available.

SRC_DIR="icons"
ensure_cmd() {
  command -v "$1" >/dev/null 2>&1 || return 1
}

if ensure_cmd rsvg-convert; then
  CONVERTER="rsvg-convert"
elif ensure_cmd convert; then
  CONVERTER="convert"
else
  echo "No SVG converter found. Install 'librsvg2-bin' or 'imagemagick'." >&2
  exit 2
fi

echo "Using converter: $CONVERTER"

mkdir -p "$SRC_DIR"

sizes=(16 48 128)
for s in "${sizes[@]}"; do
  in="$SRC_DIR/icon-${s}.svg"
  out="$SRC_DIR/icon-${s}.png"
  if [ ! -f "$in" ]; then
    echo "Source $in missing; skipping generation for $s" >&2
    continue
  fi
  echo "Generating $out"
  if [ "$CONVERTER" = "rsvg-convert" ]; then
    rsvg-convert -w "$s" -h "$s" "$in" -o "$out"
  else
    convert "$in" -resize ${s}x${s} "$out"
  fi
done

echo "Icon generation complete."
