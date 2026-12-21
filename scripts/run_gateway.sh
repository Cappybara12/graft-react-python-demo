#!/bin/bash
# Starts the Graftcode Gateway hosting the Python class (foreground).
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
GG="${GG_BIN:-$(command -v gg || true)}"
[ -z "$GG" ] && { echo "gg not found. Install: https://docs.graftcode.com/quick-start (or set GG_BIN)"; exit 1; }
# If the gateway says "Cannot find Python installed", point it at your Python prefix:
if [ -n "${PY_HOME:-}" ]; then
  export PYTHONHOME="$PY_HOME" DYLD_LIBRARY_PATH="$PY_HOME/lib:${DYLD_LIBRARY_PATH:-}"
fi
cd "$ROOT/backend"
exec "$GG" ./topic_service.py --runtime python --types "*TopicService*" \
  --port 8080 --httpPort 8081 --corsAllowedOrigins http://localhost:5173 --gatewayName topic-demo
