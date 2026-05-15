from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from seed_data import components_data

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

learning_paths = {}

@app.get("/")
def home():
    return {
        "message": "Backend running successfully"
    }

@app.get("/api/components")
def get_components():
    return components_data

@app.post("/api/learning-paths")
def save_learning_path(payload: dict):

    learning_paths["current"] = payload

    return {
        "message": "Learning path saved",
        "data": payload
    }

@app.get("/api/learning-paths/current")
def get_learning_path():

    return learning_paths.get("current", {})