from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.generate import router as generate_router
from routes.debug import router as debug_router
from routes.review import router as review_router

app = FastAPI(title="AI Copilot API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(generate_router)
app.include_router(debug_router)
app.include_router(review_router)

# Home route
@app.get("/")
def home():
    return {"message": "AI Copilot Running 🚀"}

