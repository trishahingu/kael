from fastapi import FastAPI

app = FastAPI(
    title="KAEL API",
    description="KAEL - Digital Cognitive Twin Platform",
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "project": "KAEL",
        "status": "Running",
        "message": "Welcome to KAEL API 🚀"
    }


@app.get("/health")
def health():
    return {
        "status": "Healthy",
        "server": "Running"
    }