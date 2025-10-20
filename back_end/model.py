import os
import json
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

# Đường dẫn tới thư mục BERT_luu_app
model_path = os.path.join(os.path.dirname(__file__), "BERT_luu_app")

# Load tokenizer và model
tokenizer = AutoTokenizer.from_pretrained(model_path)
model = AutoModelForSequenceClassification.from_pretrained(model_path)

# Load id2label
with open(os.path.join(model_path, "id2label.json")) as f:
    id2label = json.load(f)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)

def get_prediction(text: str):
    input_ids = tokenizer.encode(text, return_tensors="pt")
    input_ids = input_ids.to(device)
    model.eval()
    with torch.no_grad():
        output = model(input_ids)
        preds = torch.nn.functional.softmax(output.logits, dim=-1)
    prob = torch.max(preds).item() * 100
    idx = torch.argmax(preds).item()
    sentiment = id2label[str(idx)]
    return sentiment, prob
