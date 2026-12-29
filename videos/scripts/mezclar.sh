#!/bin/bash
# Mezcla voz y fondo por separado: iguala la voz (susurros incluidos) y baja el fondo solo cuando se habla.
#   bash scripts/mezclar.sh voz.wav fondo.wav imagen.mp4 salida.mp4
set -euo pipefail
V=$1 F=$2 I=$3 O=$4 T=$(mktemp -d)
ffmpeg -hide_banner -loglevel error -y -i "$V" -af "highpass=f=75,speechnorm=e=6:r=0.0005:l=1:p=0.85,acompressor=threshold=-20dB:ratio=3:attack=8:release=140,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000" "$T/v.wav"
ffmpeg -hide_banner -loglevel error -y -i "$F" -af "lowshelf=f=90:g=-5,loudnorm=I=-26:TP=-6:LRA=11,aresample=48000" "$T/f.wav"
ffmpeg -hide_banner -loglevel error -y -i "$T/v.wav" -i "$T/f.wav" -filter_complex "[0:a]asplit=2[v][k];[1:a][k]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350[d];[v][d]amix=inputs=2:normalize=0,alimiter=limit=0.85:level=0[m]" -map "[m]" "$T/m.wav"
G=$(ffmpeg -hide_banner -i "$T/m.wav" -af loudnorm=I=-14:TP=-1.5:print_format=json -f null - 2>&1 | sed -n 's/.*"input_i" : "\(.*\)".*/\1/p')
ffmpeg -hide_banner -loglevel error -y -i "$I" -i "$T/m.wav" -map 0:v -map 1:a -af "volume=$(python3 -c "print(-14-($G))")dB,alimiter=limit=0.84:level=0" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$O"
for x in "$T/v.wav" "$T/f.wav" "$O"; do echo "$x"; ffmpeg -hide_banner -i "$x" -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|LRA|Peak):"; done
