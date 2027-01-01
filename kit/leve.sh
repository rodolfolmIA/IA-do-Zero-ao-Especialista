#!/bin/bash
# Versão leve dos vídeos, só para o artifact, que aceita até 256 MiB por versão. O site fica com a qualidade cheia.
# bash leve.sh <pasta v da origem> <pasta de saída>   Só refaz o que mudou: guarda o sha do original em <id>.origem
# Os vídeos de papel usam uma receita própria (P), a mesma limpeza de grão aprovada para o site em 01/01/2027. Os feitos com a receita anterior (ANTES) continuam valendo enquanto o vídeo não mudar.
# Para refazer todos os de papel, deixe ANTES vazio.
V=$1; L=$2; P=papel3; ANTES=papel2; mkdir -p "$L"; export V L P ANTES
um(){ f=$1; id=$(basename "$f" .mp4); h=$(sha256sum "$f" | cut -c1-16); papel=0; s=$h; [ -f "$V/../kit/papel/cenas/$id.js" ] && papel=1 && h=$s-$P
 o=$(cat "$L/$id.origem" 2>/dev/null); [ -s "$L/$id.mp4" ] && { [ "$o" = "$h" ] || { [ $papel = 1 ] && [ -n "$ANTES" ] && [ "$o" = "$s-$ANTES" ]; }; } && return
 if [ $papel = 1 ]; then vf="bilateral=sigmaS=2:sigmaR=0.05,scale=1120:630:flags=lanczos"; q=35; jeito="-tune animation"; x="aq-mode=3"; som="-c:a aac -b:a 64k -ac 1"; else vf="scale=1120:630:flags=lanczos"; q=29; jeito=""; x="aq-mode=3:bframes=6:ref=5"; som="-c:a copy"; fi
 ffmpeg -y -loglevel error -i "$f" -threads 1 -vf "$vf" -c:v libx264 -preset slow -crf $q $jeito -x264-params "$x" -pix_fmt yuv420p -movflags +faststart $som "$L/$id.tmp.mp4" </dev/null || { echo "FALHOU $id"; return; }
 a=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); b=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$L/$id.tmp.mp4"); awk -v a=$a -v b=$b 'BEGIN{d=a-b; if(d<0)d=-d; exit !(d<0.12)}' || { echo "DURAÇÃO $id $a $b"; return; }
 mv "$L/$id.tmp.mp4" "$L/$id.mp4"; echo $h > "$L/$id.origem"; }
export -f um; ls "$V"/*.mp4 | xargs -P ${N:-4} -I{} bash -c 'um "{}"'; echo "fim $(ls "$L"/*.mp4 | wc -l) vídeos, $(du -cb "$L"/*.mp4 | tail -1 | cut -f1) bytes"
