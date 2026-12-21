# React + Python without a REST API (Graftcode demo)

A three-method Python class (`backend/topic_service.py`) called straight from a React page
through a generated Graft. `api-version/` holds the same three functions written the usual way
(FastAPI routes + a fetch client) for comparison; it is for reading, not part of the running demo.

```bash
bash scripts/start.sh   # gateway, install the generated Graft, start React
bash scripts/stop.sh
```

Needs Python 3.10+, Node 18+ and the Graftcode Gateway (`gg`): https://docs.graftcode.com/quick-start
If the gateway says "Cannot find Python installed", set `PY_HOME` to your Python prefix.

React: http://localhost:5173 · Graft Vision: http://localhost:8080 · MCP: http://localhost:8081/mcp
