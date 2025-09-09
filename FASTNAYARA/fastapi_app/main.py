from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import init_database
from routers import auth, portfolio
from fastapi_config import settings

app = FastAPI(
    title="Portfolio API",
    description="API para sistema de portfólios",
    version="1.0.0"
)

# Initialize database
init_database()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure as needed
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(portfolio.router, prefix="/api/portfolio", tags=["Portfolio"])

@app.get("/")
def home():
    return {"message": "Servidor rodando com sucesso!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
