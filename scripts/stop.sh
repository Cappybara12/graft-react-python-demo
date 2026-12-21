#!/bin/bash
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
for f in gateway ui; do [ -f "$ROOT/logs/$f.pid" ] && kill "$(cat "$ROOT/logs/$f.pid")" 2>/dev/null; done; true
