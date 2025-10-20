from fastapi import FastAPI
from pydantic import BaseModel
from model import get_prediction
from mongodb import insert_prediction, get_all_predictions
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

## ko thêm /, chỉ thêm domain và port
allow_origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextItem(BaseModel):
    text: str

@app.post("/predict")
def predict_sentiment(item: TextItem):
    sentiment, prob = get_prediction(item.text)
    insert_prediction(item.text, sentiment, prob)
    return {"sentiment": sentiment, "probability": prob}

#JSON chỉ hỗ trợ str, int, float, bool, list, dict, None,
@app.get("/result")
def get_predictions():  
    results = get_all_predictions()
    for r in results:
        r["_id"] = str(r["_id"])  # _id ko thuộc kiểu dữ liệu nào phía trên
    return {"results": results}



