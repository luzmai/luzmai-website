#!/usr/bin/env bash
# Rebuilds the files of src/assets/media/ that are cut or encoded (docs/media.md names the others): the videos, their posters, the story photo and the
# Assistant's closing photo from the masters, which stay outside the repository; Luz María's photo
# from design/assets/.
# Usage: pnpm media. docs/media.md explains the choices; this file holds the commands.
#
#   MEDIA_MASTERS  folder with the Pexels videos (default ../recursos/videos)
#   MEDIA_PHOTOS   folder with story-hands-dough.jpg and the Pexels photo of the Assistant's closing
#                  (default: the parent of MEDIA_MASTERS)
#
# Relative paths are read from the repository root. Needs ffmpeg with libx264, libvpx-vp9 and
# libsvtav1, and exiftool or the sharp dev dependency. The same masters and the same tools give
# the same bytes: no timestamps or muxer tags, and the two-pass logs live in a temporary folder.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$root"

masters="${MEDIA_MASTERS:-../recursos/videos}"
photos="${MEDIA_PHOTOS:-$masters/..}"
out="src/assets/media"

for tool in ffmpeg ffprobe; do
  command -v "$tool" >/dev/null || { echo "media: $tool not found" >&2; exit 1; }
done
for encoder in libx264 libvpx-vp9 libsvtav1; do
  ffmpeg -hide_banner -encoders 2>/dev/null | grep -q " $encoder " ||
    { echo "media: ffmpeg has no $encoder" >&2; exit 1; }
done

# The clips. The hero box is 16:13 at 1280 x 1040: a 1080p master crops to 1330 x 1080, a 2160p
# one to 2658 x 2160, and x is the design's horizontal focus (object-position) of the leftover
# width. The about page's closing box is 16:11 at 960 x 660, centered.
#   START, DURATION, POSTER_AT: seconds in the master. POSTER_AT is the design's poster frame.
#   CROP: ffmpeg crop=w:h:x:y in master pixels.
#      name            master                          start dur crop            w    h    poster mp4   webm
clips=(
  "hero-01-work    7393133-hd_1920_1080_25fps.mp4  6.08  7   1330:1080:295:0 1280 1040 6.08   1400k 1100k"
  "hero-02-pause   4115528-uhd_3840_2160_25fps.mp4 0     8   2658:2160:650:0 1280 1040 3.08   1300k 1000k"
  "hero-03-family  6970193-hd_1920_1080_30fps.mp4  0     8   1330:1080:354:0 1280 1040 3.03   1300k 1000k"
  "about-closing   4087104-uhd_3840_2160_25fps.mp4 9.12  8   3142:2160:349:0 960  660  9.12   1000k 800k"
)
story="$photos/story-hands-dough.jpg"
closing="$photos/pexels-arina-krasnikova-5951380.jpg"
luz="design/assets/luz-maria.jpg"

# Every input is checked before anything is encoded, so a missing master never leaves half a set.
missing=0
for clip in "${clips[@]}"; do
  read -r _ master _ <<<"$clip"
  [[ -f "$masters/$master" ]] || { echo "media: missing master $masters/$master (set MEDIA_MASTERS)" >&2; missing=1; }
done
[[ -f "$story" ]] || { echo "media: missing $story (set MEDIA_PHOTOS)" >&2; missing=1; }
[[ -f "$closing" ]] || { echo "media: missing $closing (set MEDIA_PHOTOS)" >&2; missing=1; }
[[ -f "$luz" ]] || { echo "media: missing $luz" >&2; missing=1; }
(( missing == 0 )) || exit 1

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$out"

ff=(ffmpeg -hide_banner -loglevel error -y)
# SVT-AV1 logs to stderr on its own; 1 keeps errors only.
export SVT_LOG=1
# Drop container metadata and the encoder tag so a rebuild is byte-identical.
clean=(-map_metadata -1 -map_chapters -1 -fflags +bitexact -flags:v +bitexact)
bt709=(-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv)

# video NAME MASTER START DURATION CROP WIDTH HEIGHT POSTER_AT MP4_RATE WEBM_RATE (a line of clips)
video() {
  local name="$1" master="$masters/$2" start="$3" duration="$4" crop="$5" width="$6" height="$7"
  local poster_at="$8" mp4_rate="$9" webm_rate="${10}"
  local vf="crop=$crop,scale=$width:$height:flags=lanczos,format=yuv420p"
  echo "media: $name"

  local x264=(-c:v libx264 -preset veryslow -profile:v high -level:v 4.0 -b:v "$mp4_rate" -passlogfile "$tmp/$name-x264")
  "${ff[@]}" -ss "$start" -t "$duration" -i "$master" -an -vf "$vf" "${x264[@]}" -pass 1 -f null /dev/null
  "${ff[@]}" -ss "$start" -t "$duration" -i "$master" -an -vf "$vf" "${x264[@]}" -pass 2 \
    "${bt709[@]}" "${clean[@]}" -movflags +faststart -f mp4 "$out/$name.mp4"

  local vp9=(-c:v libvpx-vp9 -b:v "$webm_rate" -deadline good -cpu-used 1 -row-mt 1 -tile-columns 2
    -auto-alt-ref 1 -lag-in-frames 25 -threads 4 -passlogfile "$tmp/$name-vp9")
  "${ff[@]}" -ss "$start" -t "$duration" -i "$master" -an -vf "$vf" "${vp9[@]}" -pass 1 -f null /dev/null
  "${ff[@]}" -ss "$start" -t "$duration" -i "$master" -an -vf "$vf" "${vp9[@]}" -pass 2 \
    "${bt709[@]}" "${clean[@]}" -f webm "$out/$name.webm"

  # JPEG decoders assume the BT.601 matrix and full range; the masters are BT.709, limited.
  "${ff[@]}" -ss "$poster_at" -i "$master" -frames:v 1 -an \
    -vf "crop=$crop,scale=$width:$height:flags=lanczos:out_color_matrix=bt601:out_range=full,format=yuvj420p" \
    -q:v 4 "${clean[@]}" -f image2 -c:v mjpeg "$out/$name-poster.jpg"
  "${ff[@]}" -ss "$poster_at" -i "$master" -frames:v 1 -an -vf "$vf" \
    -c:v libsvtav1 -preset 4 -crf 24 -svtav1-params "lp=1" "${bt709[@]}" "${clean[@]}" \
    -f avif "$out/$name-poster.avif"
}

for clip in "${clips[@]}"; do
  # shellcheck disable=SC2086 # the line splits into the arguments on purpose
  video $clip
done

# The story photo: astro:assets makes the AVIF and WebP widths from this 2400 px copy at build.
echo "media: story-hands-dough"
"${ff[@]}" -i "$story" -frames:v 1 -vf "scale=2400:-2:flags=lanczos" \
  -q:v 4 "${clean[@]}" -f image2 -c:v mjpeg "$out/story-hands-dough.jpg"

# The Assistant's closing photo: the 2336 x 3500 portrait cut to the 16:11 box of the about video,
# full width, from y = 960, so the laptop, his head and his hands behind it are inside; the box is
# too short for the top of his hair and the whole of his hands both, and the hands win. Then
# 1920 x 1320. astro:assets makes the AVIF and WebP widths from it at build.
echo "media: assistant-closing-break"
"${ff[@]}" -i "$closing" -frames:v 1 -vf "crop=2336:1606:0:960,scale=1920:1320:flags=lanczos" \
  -q:v 3 "${clean[@]}" -f image2 -c:v mjpeg "$out/assistant-closing-break.jpg"

# Luz María's photo (the founder's, used only on /about) is already web-sized. Its EXIF and IPTC
# go; its Display P3 profile stays, or the colors shift. exiftool copies the JPEG data untouched;
# without it, sharp re-encodes once at quality 90. ffmpeg would drop the profile.
echo "media: luz-maria"
if command -v exiftool >/dev/null; then
  exiftool -q -all= -tagsfromfile @ -icc_profile -o "$tmp/luz-maria.jpg" "$luz"
  mv "$tmp/luz-maria.jpg" "$out/luz-maria.jpg"
else
  node -e 'require("sharp")(process.argv[1]).keepIccProfile().jpeg({ quality: 90 }).toFile(process.argv[2])' \
    "$luz" "$out/luz-maria.jpg"
fi

echo "media: done"
