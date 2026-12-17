#!/usr/bin/env bash
# Transforma as gravações de tela em loops leves para o site.
# Uso: scripts/preparar-videos.sh PASTA_DAS_GRAVACOES   (arquivos v1.mov a v5.mov)
set -euo pipefail
ENTRADA="${1:?informe a pasta com v1.mov a v5.mov}"
SAIDA="$(cd "$(dirname "$0")/.." && pwd)/videos"

# loop NOME ARQUIVO INICIO DURACAO RECORTE
# O último segundo se mistura com o primeiro, e por isso a repetição não dá tranco.
loop() {
  local nome=$1 arq=$2 ini=$3 dur=$4 corte=$5 tmp
  tmp="$(mktemp -d)"
  ffmpeg -v error -y -ss "$ini" -t "$((dur + 1))" -i "$ENTRADA/$arq" -an -filter_complex \
    "[0:v]fps=30,$corte,scale=1600:900:flags=lanczos,split[a][b];
     [a]trim=1:$((dur + 1)),setpts=PTS-STARTPTS,fps=30,settb=1/30[fim];
     [b]trim=0:1,setpts=PTS-STARTPTS,fps=30,settb=1/30[ini];
     [fim][ini]xfade=transition=fade:duration=1:offset=$((dur - 1)),format=yuv420p" \
    -c:v libx264 -preset veryfast -crf 12 "$tmp/base.mp4"
  ffmpeg -v error -y -i "$tmp/base.mp4" -c:v libsvtav1 -preset 6 -crf "$6" -g 150 "$SAIDA/$nome.webm"
  ffmpeg -v error -y -i "$tmp/base.mp4" -c:v libx264 -preset slow -crf "$7" -movflags +faststart "$SAIDA/$nome.mp4"
  ffmpeg -v error -y -i "$tmp/base.mp4" -vf scale=960:540 -c:v libx264 -preset slow -crf "$(($7 + 1))" -movflags +faststart "$SAIDA/$nome-m.mp4"
  ffmpeg -v error -y -i "$tmp/base.mp4" -frames:v 1 -c:v libwebp -quality 78 "$SAIDA/$nome.webp"
  rm -r "$tmp"
}
W="crop=1912:1075:0:0"
loop buraco-negro v4.mov 6  12 "$W" 38 25
loop travessia    v3.mov 8  10 "$W" 44 29
loop astronauta   v2.mov 10 8  "$W" 44 29
loop cidade       v5.mov 28 10 "$W" 42 28
loop lua          v1.mov 20 12 "crop=1912:1075:0:88" 40 27
