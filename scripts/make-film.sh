#!/usr/bin/env sh
# Builds public/video/walkthrough.mp4: slow push-ins over the design images with cross-fades.
# Needs ffmpeg (set FFMPEG=/path/to/ffmpeg if it is not on PATH).
set -e
FFMPEG="${FFMPEG:-ffmpeg}"
SHOTS="lounge-warm hero suite family-dining majlis director villa-pool"
D=3.6; X=0.8; FPS=30; N=108
inputs=""; graph=""; i=0
for s in $SHOTS; do
  inputs="$inputs -i assets-src/$s.jpg"
  # up-scale first so zoompan moves smoothly
  graph="$graph[$i:v]scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,zoompan=z='1+0.09*on/$N':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=$N:s=1280x720:fps=$FPS,format=yuv420p,setsar=1[v$i];"
  i=$((i+1))
done
prev="v0"; k=1
while [ $k -lt $i ]; do
  off=$(awk "BEGIN{printf \"%.2f\", $k*($D-$X)}")
  graph="$graph[$prev][v$k]xfade=transition=fade:duration=$X:offset=$off[x$k];"
  prev="x$k"; k=$((k+1))
done
$FFMPEG -y -loglevel error $inputs -filter_complex "${graph%;}" -map "[$prev]" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart public/video/walkthrough.mp4
