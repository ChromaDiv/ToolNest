#!/bin/sh
# Renders DeskKit's icons from design/DeskKit.icon (an Icon Composer document, built like DeskReach's and
# DeskRemote's) with Apple's ictool: the favicon and header logo (macOS look, with its rounded shape and
# margin) and the iPhone home-screen icon (full-bleed; iOS rounds the corners itself).
set -e
cd "$(dirname "$0")"
ICTOOL="/Applications/Icon Composer.app/Contents/Executables/ictool"
[ -x "$ICTOOL" ] || { echo "Icon Composer isn't installed (developer.apple.com/icon-composer)"; exit 1; }
TMP=$(mktemp -d)
mac() { # size, output: macOS icons sit in a 1024 canvas with a 100 pt margin around the 824 pt body
  body=$(( $1 * 824 / 1024 ))
  "$ICTOOL" DeskKit.icon --export-image --output-file "$TMP/body.png" --platform macOS --rendition Default \
    --width $body --height $body --scale 1 >/dev/null
  sips -p "$1" "$1" "$TMP/body.png" --out "$2" >/dev/null
}
mac 64 ../src/app/icon.png
mac 128 ../public/logo.png
"$ICTOOL" DeskKit.icon --export-image --output-file "$TMP/ios.png" --platform iOS --rendition Default \
  --width 180 --height 180 --scale 1 >/dev/null
# ictool leaves the corners transparent, which iOS would fill with black: put it on white (iOS rounds it anyway).
ffmpeg -loglevel error -y -f lavfi -i color=white:s=180x180 -i "$TMP/ios.png" -filter_complex overlay -frames:v 1 ../src/app/apple-icon.png
rm -rf "$TMP"
echo "icons updated"
