#!/usr/bin/env bash
# Haengt Cache-Intro (KI-Hinweis) und Outro an alle Blog-Audios ohne Marker,
# normalisiert auf -16 LUFS und setzt den Metadaten-Marker "cache-intro".
# Laeuft in GitHub Actions (.github/workflows/audio-intro-outro.yml),
# kann aber auch lokal im Repo-Root gestartet werden.
set -euo pipefail
cd "$(dirname "$0")/.."
INTRO="static/audio/intro.mp3"
OUTRO="static/audio/outro.mp3"
[ -f "$INTRO" ] && [ -f "$OUTRO" ] || { echo "Intro/Outro fehlen in static/audio/" >&2; exit 1; }

changed=0
while IFS= read -r -d '' f; do
  if ffprobe -v quiet -show_entries format_tags=comment -of csv=p=0 "$f" | grep -qi "cache-intro"; then
    echo "OK (Marker vorhanden): $f"
    continue
  fi
  echo "Bearbeite: $f"
  TMP="$(mktemp -d)"
  # 1) Intro + Beitrag + Outro zusammenfuegen (einheitlich 48 kHz stereo)
  ffmpeg -v error -y -i "$INTRO" -i "$f" -i "$OUTRO" \
    -filter_complex "[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];[1:a]aresample=48000,aformat=channel_layouts=stereo[a1];[2:a]aresample=48000,aformat=channel_layouts=stereo[a2];[a0][a1][a2]concat=n=3:v=0:a=1[out]" \
    -map "[out]" "$TMP/joined.wav"
  # 2) Loudnorm-Messung + Anwendung (-16 LUFS)
  MEAS=$(ffmpeg -i "$TMP/joined.wav" -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
  get() { echo "$MEAS" | grep "\"$1\"" | sed 's/[^0-9.-]//g'; }
  ffmpeg -v error -y -i "$TMP/joined.wav" \
    -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true" \
    -c:a libmp3lame -b:a 128k -ar 48000 -metadata comment="cache-intro" "$TMP/out.mp3"
  mv "$TMP/out.mp3" "$f"
  rm -rf "$TMP"
  changed=1
done < <(find content -name audio.mp3 -print0 | sort -z)

if [ "$changed" = 0 ]; then
  echo "Nichts zu tun: alle Audios haben schon Intro/Outro."
fi
