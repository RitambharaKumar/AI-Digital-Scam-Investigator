
import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
KNOWLEDGE_PATH = (
    BASE_DIR.parent / "knowledge_base" / "scam_knowledge.json"
)


def load_knowledge():
    with open(KNOWLEDGE_PATH, "r", encoding="utf-8") as file:
        return json.load(file)


def retrieve_knowledge(message, categories=None):
    knowledge = load_knowledge()

    text = message.lower()
    categories = categories or []

    results = []

    for item in knowledge:
        score = 0
        matched_keywords = []

        # Match the detected scam category
        if item["category"] in categories:
            score += 5

        # Match relevant keywords
        for keyword in item["keywords"]:
            if keyword.lower() in text:
                score += 1
                matched_keywords.append(keyword)

        if score > 0:
            results.append({
                "title": item["title"],
                "category": item["category"],
                "description": item["description"],
                "warning_signs": item["warning_signs"],
                "safety_advice": item["safety_advice"],
                "matched_keywords": matched_keywords,
                "relevance_score": score
            })

    results.sort(
        key=lambda item: item["relevance_score"],
        reverse=True
    )

    return results[:3]
