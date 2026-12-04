from fastapi import FastAPI

app = FastAPI(title="Santa's Workshop")

@app.get("/api/health")
def health():
    return {"status": "backend OK"}