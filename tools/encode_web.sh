#!/usr/bin/env bash
# Re-encode the web films from film_master.mp4 with a cleanup + upscale pipeline:
#   temporal denoise (removes the AI clips' compression shimmer) -> deband ->
#   lanczos upscale -> contrast-adaptive sharpening -> gentle grade.
# Every frame is a keyframe (-g 1) so scroll-scrubbing seeks instantly.
# Usage: FFMPEG=/path/to/ffmpeg bash tools/encode_web.sh
set -euo pipefail
cd "$(dirname "$0")/.."
FFMPEG="${FFMPEG:-ffmpeg}"
CLEAN="hqdn3d=2.5:2:4:4,deband=1thr=0.015:2thr=0.015:3thr=0.015:range=16:blur=1"
GRADE="eq=saturation=0.9:contrast=1.04:gamma=0.98,colorbalance=rs=-0.02:bs=0.03:rh=0.03:bh=-0.02"
enc() { # width crf out
  "$FFMPEG" -nostdin -hide_banner -loglevel error -y -i film_master.mp4 -an \
    -vf "$CLEAN,scale=$1:-2:flags=lanczos,cas=0.55,$GRADE,format=yuv420p" \
    -c:v libx264 -preset slow -crf "$2" -g 1 -keyint_min 1 -sc_threshold 0 -tune film -movflags +faststart "$3"
}
echo "== desktop 1440w";  enc 1440 "${WEB_CRF:-21}" site/media/film.mp4
echo "== mobile 960w";    enc 960 "${MOBILE_CRF:-22}" site/media/film_mobile.mp4
"$FFMPEG" -nostdin -hide_banner -loglevel error -y -i site/media/film.mp4 -frames:v 1 -q:v 2 site/media/poster.jpg
ls -la site/media/film.mp4 site/media/film_mobile.mp4
