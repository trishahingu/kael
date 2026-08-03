def build_document_prompt(question: str, chunks: list):
    context = "\n\n".join(
        [chunk.content for chunk in chunks]
    )

    prompt = f"""
You are KAEL, an intelligent AI assistant.

Answer ONLY using the information provided below.

If the answer is not available in the document,
reply:

"I couldn't find that information in the uploaded document."

========================
DOCUMENT
========================

{context}

========================
QUESTION
========================

{question}

========================
ANSWER
========================
"""

    return prompt