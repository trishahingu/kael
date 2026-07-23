def build_prompt(question: str, memories: list[str]):

    memory_text = "\n".join(
        f"- {memory}"
        for memory in memories
    )

    return f"""
You are KAEL, a personal AI assistant.

The user has previously shared these memories:

{memory_text}

User Question:
{question}

Answer naturally using the memories whenever they are relevant.
If the memories do not answer the question, say so clearly.
"""