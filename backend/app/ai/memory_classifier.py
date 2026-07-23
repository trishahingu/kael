import json
from app.ai.gemini import model


def classify_memory(content: str):
    prompt = f"""
You are an AI memory classifier.

Analyze the following memory and return ONLY valid JSON.

Memory:
{content}

Format:
{{
  "category": "",
  "importance": 1,
  "tags": []
}}
"""

    response = model.generate_content(prompt)

    try:
        return json.loads(response.text)
    except Exception:
        return {
            "category": "General",
            "importance": 5,
            "tags": []
        }