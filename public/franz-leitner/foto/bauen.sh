#!/usr/bin/env bash
# Builds index.html of this variant from ../index.html: same page, but the photo of the
# building (haus-foto.jpg) stands in place of the line drawing. Run again after every change to entwurf/.
# Published with the preview as .../franz-leitner/foto/ (decided by Gerald on 2026-12-23, for the customer to compare).
# haus-foto.jpg is cut from the Google Street View capture material/bilder/neu-haus.png: fine for the
# preview only. Replace it with a photo of our own (3:2, at least 1200 px wide) before anything goes live.
set -euo pipefail
cd "$(dirname "$0")"
sed -E \
 -e 's#(href|src)="(style\.css|script\.js|favicon\.svg|logo\.svg|karte\.jpg|partner/|impressum\.html|datenschutz\.html|index\.html)#\1="../\2#g' \
 -e 's#<link rel="stylesheet" href="../style.css">#&\n<link rel="stylesheet" href="foto.css">#' \
 -e 's#<img src="haus\.svg" width="800" height="400" alt="">#<img src="haus-foto.jpg" width="900" height="600" alt="">#' \
 -e 's#class="marke" href="../index.html"#class="marke" href="index.html"#' \
 ../index.html > index.html
echo "entwurf/foto/index.html gebaut."
