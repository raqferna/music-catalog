#!/bin/bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LABEL="com.raqferna.music-catalog"
PLIST_SRC="$ROOT/scripts/com.raqferna.music-catalog.plist"
PLIST_DST="$HOME/Library/LaunchAgents/$LABEL.plist"
UID_NUM="$(id -u)"

mkdir -p "$ROOT/logs"
chmod +x "$ROOT/scripts/start-server.sh"

sed "s|__PROJECT_ROOT__|$ROOT|g" "$PLIST_SRC" > "$PLIST_DST"

echo "Compilando la app…"
cd "$ROOT"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
npm run build

launchctl bootout "gui/$UID_NUM" "$PLIST_DST" 2>/dev/null || true
launchctl bootstrap "gui/$UID_NUM" "$PLIST_DST"
launchctl enable "gui/$UID_NUM/$LABEL"
launchctl kickstart -k "gui/$UID_NUM/$LABEL"

PORT="$(grep '^PORT=' "$ROOT/.env" 2>/dev/null | cut -d= -f2- || echo 7841)"
PORT="${PORT:-7841}"

echo ""
echo "Catálogo Musical en marcha como servicio."
echo "URL: http://localhost:$PORT"
echo "Logs: $ROOT/logs/service.log"
echo ""
echo "Para pararlo:  npm run service:uninstall"
echo "Para reiniciar: launchctl kickstart -k gui/$UID_NUM/$LABEL"
