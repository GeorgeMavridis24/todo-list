from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TodoItem(BaseModel):
    title:str
def classify(text: str):
    text = text.lower()
    if any(word in text for word in ["alert","important","until","high prio","high priority","urgent","deadline","asap","immediately"]):
        return "Important"
    elif any(word in text for word in ["notify","remind","reminder","remember","note"]):
        return "Reminder"
    elif any(word in text for word in ["work","office","meeting","project","task","job"]):
        return "Work"
    else :
        return "General"
    

@app.post("/classify")
async def analyze_task(task: TodoItem):
    category = classify(task.title)
    return {"category": category}      

