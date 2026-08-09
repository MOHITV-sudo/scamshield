from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from ai import analyze_scam

app = FastAPI(title="ScamShield API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://scamshield-eta.vercel.app",],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"], 
)


class ScamRequest(BaseModel):
    text: str
    category: str = "Message"


@app.get("/")
def home():
    return {
        "message": "ScamShield API is running 🛡️"
    }


@app.post("/analyze")
def analyze(request: ScamRequest):
    result = analyze_scam(request.text, request.category)
    return result