"""A plain Python class. Graftcode exposes its public methods; no web framework involved."""
import json
import re
from pathlib import Path

DRAFTS = Path(__file__).parent / "drafts"
TOPICS = [
    {"id": 1, "title": "Monolith vs microservices", "status": "idea"},
    {"id": 2, "title": "MCP security basics", "status": "researching"},
    {"id": 3, "title": "gRPC vs REST", "status": "idea"},
]


class TopicService:
    def get_status(self) -> str:
        """Health check: how many topics are waiting."""
        return f"{len(TOPICS)} topics in the queue"

    def list_topics(self) -> str:
        """All topics as a JSON string."""
        return json.dumps(TOPICS)

    def save_draft(self, filename: str, content: str) -> str:
        """Save a draft file. Rejects anything that is not a plain .md name."""
        if not re.fullmatch(r"[A-Za-z0-9_-]+\.md", filename):
            raise ValueError("filename must look like my-draft.md")
        DRAFTS.mkdir(exist_ok=True)
        (DRAFTS / filename).write_text(content)
        return f"saved {filename} ({len(content)} characters)"
