from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
from dotenv import load_dotenv

from .routers import discharge_summary
from .config import settings

load_dotenv()

app = FastAPI(
    title="Discharge Summary Generator",
    description="Generate patient discharge summaries using AI",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify actual frontend domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "discharge-summary-generator"}

app.include_router(discharge_summary.router, prefix="/api")

# Serve static files (React app) - MUST be last to avoid catching API routes
if os.path.exists("frontend/dist"):
    app.mount("/", StaticFiles(directory="frontend/dist", html=True), name="static")