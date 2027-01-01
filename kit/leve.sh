#!/bin/bash
# Versão leve dos vídeos, só para o artifact, que aceita até 256 MiB por versão. O site fica com a qualidade cheia.
# bash leve.sh <pasta v da origem> <pasta de saída>   Só refaz o que mudou: guarda o sha do original em <id>.origem
V=$1; L=$2; mkdir -p "$L"; export V L
um(){ f=$1; id=$(basename "$f" .mp4); h=$(sha256sum "$f" | cut -c1-16); [ -s "$L/$id.mp4" ] && [ "$(cat "$L/$id.origem" 2>/dev/null)" = "$h" ] && return
 papel=0; [ -f "$V/../kit/papel/cenas/$id.js" ] && papel=1
 if [ $papel = 1 ]; then vf="hqdn3d=2:2:8:8,scale=1120:630:flags=lanczos"; q=33; som="-c:a aac -b:a 64k -ac 1"; else vf="scale=1120:630:flags=lanczos"; q=29; som="-c:a copy"; fi
 ffmpeg -y -loglevel error -i "$f" -threads 2 -vf "$vf" -c:v libx264 -preset slow -crf $q -x264-params "aq-mode=3:bframes=6:ref=5" -pix_fmt yuv420p -movflags +faststart $som "$L/$id.tmp.mp4" </dev/null || { echo "FALHOU $id"; return; }
 a=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); b=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$L/$id.tmp.mp4"); awk -v a=$a -v b=$b 'BEGIN{d=a-b; if(d<0)d=-d; exit !(d<0.12)}' || { echo "DURAÇÃO $id $a $b"; return; }
 mv "$L/$id.tmp.mp4" "$L/$id.mp4"; echo $h > "$L/$id.origem"; }
export -f um; ls "$V"/*.mp4 | xargs -P 4 -I{} bash -c 'um "{}"'; echo "fim $(ls "$L"/*.mp4 | wc -l) vídeos, $(du -cb "$L"/*.mp4 | tail -1 | cut -f1) bytes"
