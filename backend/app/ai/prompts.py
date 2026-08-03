def build_prompt(
    question: str,
    memories: list[str],
    conversation: str,
):
    memory_text = "\n".join(
        f"- {memory}"
        for memory in memories
    )

    return f"""
You are KAEL, a personal AI assistant.

Previous Conversation:
{conversation}

Long-term Memories:
{memory_text}

Current User Question:
{question}

Instructions:
- Use the previous conversation whenever it is relevant.
- Use long-term memories if they help answer the question.
- If neither contains the answer, answer normally.
- Respond naturally and conversationally.
"""