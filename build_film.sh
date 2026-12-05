#!/usr/bin/env bash
# ------------------------------------------------------------------
#  build_film.sh — joins clips/clip1..6.mp4 into ONE continuous film
#  and writes the web versions used by site/.
#
#  Usage:   ./build_film.sh
#  Options (environment variables):
#    FFMPEG=/path/to/ffmpeg     ffmpeg binary            (default: ffmpeg on PATH)
#    FFPROBE=/path/to/ffprobe   ffprobe binary           (optional; falls back to ffmpeg -i)
#    XFADE=0.25                 crossfade length at every join, seconds
#    BLACK=0.045                black point for colorlevels (pushes dark greys to #000)
#    W=1280 H=720               working size (use the clips' native size to avoid upscaling)
#    WEB_CRF=21 MOBILE_CRF=23   web film quality (lower = sharper, bigger)
#    WM="x:y:w:h"               Veo watermark box in 1920x1080 coordinates.
#                               Inspect build/watermark_check/*.png and set it.
#                               WM=none disables delogo.
# ------------------------------------------------------------------
set -euo pipefail
cd "$(dirname "$0")"

FFMPEG="${FFMPEG:-ffmpeg}"
FFPROBE="${FFPROBE:-ffprobe}"
XFADE="${XFADE:-0.25}"
BLACK="${BLACK:-0.045}"
WM="${WM:-1720:990:170:66}"   # typical Veo mark position at 1080p — VERIFY with build/watermark_check
W="${W:-1920}"; H="${H:-1080}"; FPS=24
WEB_CRF="${WEB_CRF:-21}"; MOBILE_CRF="${MOBILE_CRF:-23}"
SHARPEN="${SHARPEN:-unsharp=5:5:0.55:5:5:0}"   # light sharpening for the web films (SHARPEN=none to skip)
# cinematic grade for the web films: slightly desaturated, warm highlights, cool shadows, soft S-curve (GRADE=none to skip)
GRADE="${GRADE:-eq=saturation=0.86:contrast=1.05:gamma=0.97,colorbalance=rs=-0.03:gs=-0.01:bs=0.035:rm=0.01:bm=-0.01:rh=0.045:gh=0.015:bh=-0.035,curves=all='0/0 0.25/0.21 0.6/0.63 1/0.97'}"

command -v "$FFMPEG" >/dev/null 2>&1 || { echo "ffmpeg not found. Install it (Windows: winget install ffmpeg, macOS: brew install ffmpeg) or set FFMPEG=/path/to/ffmpeg"; exit 1; }

# 1 ── every clip must exist. Never build a partial film. ----------------------
missing=()
for i in 1 2 3 4 5 6; do [ -f "clips/clip$i.mp4" ] || missing+=("clips/clip$i.mp4"); done
if [ ${#missing[@]} -gt 0 ]; then
  echo "STOP: the film cannot be assembled. Missing:"; printf '  - %s\n' "${missing[@]}"
  echo "Add the clips (lowercase names, no spaces) and run this script again."
  exit 2
fi

mkdir -p build/norm build/watermark_check build/joins build/timeline site/media

duration() { # seconds as float
  if command -v "$FFPROBE" >/dev/null 2>&1; then
    "$FFPROBE" -v error -show_entries format=duration -of default=nw=1:nk=1 "$1"
  else
    { "$FFMPEG" -nostdin -hide_banner -i "$1" 2>&1 || true; } | awk -F'[ ,:]+' '/Duration/ {print $3*3600+$4*60+$5; exit}'
  fi
}

# 2 ── inspect + normalise (size, fps, pixel format, SAR; audio dropped) -------
echo "== Inspecting and normalising clips"
durs=()
for i in 1 2 3 4 5 6; do
  src="clips/clip$i.mp4"
  { "$FFMPEG" -nostdin -hide_banner -i "$src" 2>&1 || true; } | grep -E "Duration|Video:" | sed "s/^/  clip$i /" || true
  "$FFMPEG" -nostdin -hide_banner -loglevel error -y -i "$src" -an \
    -vf "scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:black,fps=${FPS},setsar=1,format=yuv420p" \
    -c:v libx264 -preset medium -crf 14 "build/norm/clip$i.mp4"
  d=$(duration "build/norm/clip$i.mp4"); durs+=("$d")
  # bottom-right corner crop, to locate the Veo watermark by eye
  "$FFMPEG" -nostdin -hide_banner -loglevel error -y -ss 1 -i "build/norm/clip$i.mp4" -frames:v 1 \
    -vf "crop=480:200:${W}-480:${H}-200,scale=960:-1" "build/watermark_check/clip${i}_corner.png"
  echo "  clip$i normalised: ${d}s"
done

# 3 ── xfade chain ------------------------------------------------------------
inputs=(); for i in 1 2 3 4 5 6; do inputs+=(-i "build/norm/clip$i.mp4"); done
filter=""; prev="[0:v]"; acc=0; offsets=()
for k in 1 2 3 4 5; do
  acc=$(awk -v a="$acc" -v d="${durs[$((k-1))]}" -v x="$XFADE" 'BEGIN{printf "%.3f", a+d-x}')
  offsets+=("$acc")
  out="[x$k]"; [ $k -eq 5 ] && out="[joined]"
  filter+="${prev}[$k:v]xfade=transition=fade:duration=${XFADE}:offset=${acc}${out};"
  prev="[x$k]"
done
post="colorlevels=rimin=${BLACK}:gimin=${BLACK}:bimin=${BLACK}"
if [ "$WM" != "none" ]; then
  IFS=: read -r wx wy ww wh <<<"$WM"
  post="delogo=x=${wx}:y=${wy}:w=${ww}:h=${wh},${post}"
  echo "== Covering watermark at x=$wx y=$wy w=$ww h=$wh (check build/watermark_check)"
fi
filter+="[joined]${post},format=yuv420p[v]"

echo "== Writing film_master.mp4"
"$FFMPEG" -nostdin -hide_banner -loglevel error -y "${inputs[@]}" -filter_complex "$filter" -map "[v]" -an \
  -c:v libx264 -preset slow -crf 15 -movflags +faststart film_master.mp4

# 4 ── web versions: every frame a keyframe so scroll seeking is instant -------
web() { # width crf out
  sh=""; [ "$SHARPEN" != "none" ] && sh=",$SHARPEN"
  gr=""; [ "$GRADE" != "none" ] && gr="${GRADE},"
  "$FFMPEG" -nostdin -hide_banner -loglevel error -y -i film_master.mp4 -an -vf "${gr}scale=$1:-2:flags=lanczos${sh},format=yuv420p" \
    -c:v libx264 -preset slow -crf "$2" -g 1 -keyint_min 1 -sc_threshold 0 -tune film -movflags +faststart "$3"
}
echo "== Writing site/media/film.mp4 (1280w) and film_mobile.mp4 (854w)"
web 1280 "$WEB_CRF" site/media/film.mp4
web 854 "$MOBILE_CRF" site/media/film_mobile.mp4
"$FFMPEG" -nostdin -hide_banner -loglevel error -y -i film_master.mp4 -frames:v 1 -vf "${GRADE/#none/null},scale=1280:-2" -q:v 2 site/media/poster.jpg

# 5 ── check frames: around every join, and one frame every 0.5 s -------------
echo "== Exporting check frames"
for k in 1 2 3 4 5; do
  o=${offsets[$((k-1))]}
  for dt in -0.50 -0.12 0.00 0.12 0.25 0.50; do
    t=$(awk -v o="$o" -v d="$dt" 'BEGIN{t=o+d; if(t<0)t=0; printf "%.2f", t}')
    "$FFMPEG" -nostdin -hide_banner -loglevel error -y -ss "$t" -i film_master.mp4 -frames:v 1 -vf scale=640:-2 "build/joins/join${k}_t${t}.jpg"
  done
done
"$FFMPEG" -nostdin -hide_banner -loglevel error -y -i film_master.mp4 -vf "fps=2,scale=480:-2" build/timeline/t_%03d.jpg

total=$(duration film_master.mp4)
echo
echo "== DONE"
echo "  film length : ${total}s"
echo "  joins at    : ${offsets[*]} (s)"
ls -lh film_master.mp4 site/media/film.mp4 site/media/film_mobile.mp4 site/media/poster.jpg | awk '{print "  "$5"  "$9}'
echo "  Frame i in build/timeline is at (i-1)*0.5 s. Use them to tune site/config.js -> film.timeline."
