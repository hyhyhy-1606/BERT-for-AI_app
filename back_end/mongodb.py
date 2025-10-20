from pymongo import MongoClient
from datetime import datetime


client = MongoClient("mongodb://localhost:27017/")  
db = client["sentiment_db"]
collection = db["predictions"]

def insert_prediction(text: str, sentiment: str, probability: float):
    
    record = {
        "text": text,
        "sentiment": sentiment,
        "probability": probability,
        "timestamp": datetime.utcnow()
    }
    collection.insert_one(record)

def get_all_predictions():
    return list(collection.find())
