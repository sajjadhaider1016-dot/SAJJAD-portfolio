#!/usr/bin/env bash
# Build the web films from AI-upscaled frames (Real-ESRGAN, realesr-animevideov3 x2).
#   1. frames:  ffmpeg -i film_master.mp4 -vf hqdn3d=1.5:1.5:3:3 -q:v 1 build/esr/in/f%05d.jpg
#   2. upscale: tools/realesrgan/realesrgan-ncnn-vulkan.exe -i build/esr/in -o build/esr/out -n realesr-animevideov3 -s 2 -f jpg
#   3. this script: 2560x1440 frames -> graded, supersampled 1440w (desktop) and 960w (mobile), every frame a keyframe.
# A little of the original (lanczos-upscaled) is mixed back in so skin keeps natural texture.
set -euo pipefail
cd "$(dirname "$0")/.."
FFMPEG="${FFMPEG:-ffmpeg}"
GRADE="eq=saturation=0.92:contrast=1.03:gamma=0.98,colorbalance=rs=-0.02:bs=0.03:rh=0.02:bh=-0.02"
enc() { # width crf out [gop]
  "$FFMPEG" -nostdin -hide_banner -loglevel error -y \
    -framerate 24 -i build/esr/out/f%05d.jpg -i film_master.mp4 -an \
    -filter_complex "[0:v]scale=$1:-2:flags=lanczos,setsar=1[a];[1:v]scale=$1:-2:flags=lanczos,setsar=1[b];[a][b]blend=all_expr='A*0.82+B*0.18',$GRADE,format=yuv420p[v]" \
    -map "[v]" -c:v libx264 -preset slow -crf "$2" -g "${4:-1}" -keyint_min 1 -sc_threshold 0 -tune film -movflags +faststart "$3"
}
# desktop: a keyframe every half second keeps the file small; seeking stays smooth
echo "== desktop 1440w"; enc 1440 "${WEB_CRF:-21}" site/media/film.mp4 12
# phones: only the slice of the frame a portrait screen shows (x 8%..72%, see film.mobileCrop in site/config.js),
# at 1152x1012, so faces stay sharp; a keyframe every half second
echo "== mobile crop 1152x1012"
"$FFMPEG" -nostdin -hide_banner -loglevel error -y -framerate 24 -i build/esr/out/f%05d.jpg -i film_master.mp4 -an   -filter_complex "[0:v]crop=1638:1440:204:0,scale=1152:1012:flags=lanczos,setsar=1[a];[1:v]scale=2560:1440:flags=lanczos,crop=1638:1440:204:0,scale=1152:1012:flags=lanczos,setsar=1[b];[a][b]blend=all_expr='A*0.82+B*0.18',$GRADE,format=yuv420p[v]"   -map "[v]" -c:v libx264 -preset slow -crf "${MOBILE_CRF:-25}" -g 12 -keyint_min 1 -sc_threshold 0 -tune film -movflags +faststart site/media/film_mobile.mp4
"$FFMPEG" -nostdin -hide_banner -loglevel error -y -i site/media/film.mp4 -frames:v 1 -q:v 2 site/media/poster.jpg
ls -la site/media/film.mp4 site/media/film_mobile.mp4
