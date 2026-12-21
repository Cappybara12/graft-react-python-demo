#!/bin/bash
# Gateway -> install the generated Graft into the frontend -> start Vite.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; LOG="$ROOT/logs/gateway.log"; mkdir -p "$ROOT/logs"
bash "$ROOT/scripts/stop.sh" >/dev/null 2>&1
nohup bash "$ROOT/scripts/run_gateway.sh" > "$LOG" 2>&1 & echo $! > "$ROOT/logs/gateway.pid"
for i in $(seq 1 90); do grep -q "Websocket server is available" "$LOG" 2>/dev/null && break; sleep 1; done
grep -q "Websocket server is available" "$LOG" || { echo "Gateway failed, see $LOG"; exit 1; }
# The gateway prints the exact install command for the Graft; run it.
CMD="$(sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -m1 '^npm install --registry')"
PKG="$(printf '%s' "$CMD" | grep -oE '@graft/[^@ ]+' | head -1)"
echo "{ \"name\": \"$PKG\" }" > "$ROOT/frontend/graft-package.json"
(cd "$ROOT/frontend" && npm install --no-audit --no-fund >/dev/null 2>&1; eval "$CMD --no-save --no-audit --no-fund" >/dev/null 2>&1)
(cd "$ROOT/frontend" && nohup npm run dev > "$ROOT/logs/ui.log" 2>&1 & echo $! > "$ROOT/logs/ui.pid")
echo "Vision + gateway: http://localhost:8080   React: http://localhost:5173"
