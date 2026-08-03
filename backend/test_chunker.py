from app.utils.text_chunker import chunk_text

text = """
Artificial Intelligence is transforming industries worldwide.
""" * 100

chunks = chunk_text(text)

print("Total Chunks:", len(chunks))

for i, chunk in enumerate(chunks):
    print(f"\nChunk {i+1}")
    print(chunk[:100])