
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from orchestrator import handle_query

app = FastAPI()

class QueryRequest(BaseModel):
    query: str
    propertyId: str | None = None

@app.post("/query")
def query_endpoint(req: QueryRequest):
    return handle_query(req)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)
