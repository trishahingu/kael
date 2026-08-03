from app.utils.file_reader import read_pdf

text = read_pdf("uploads/sample.pdf")

print(text[:500])