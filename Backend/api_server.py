from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from keras.models import load_model
import numpy as np
import cv2
import io
from PIL import Image

app = FastAPI()

# Allow your React frontend to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to your frontend URL for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model once at startup
model = load_model(r"D:\Proj pneumonia\Pneumonia detection using DL\Model\pneumonia_model.keras")

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # Read and preprocess uploaded image
    contents = await file.read()
    img = Image.open(io.BytesIO(contents)).convert("L")
    img = img.resize((150, 150))
    img = np.array(img).reshape(1, 150, 150, 1) / 255.0

    # Predict
    prediction = model.predict(img)[0][0]
    label = "Normal" if prediction > 0.5 else "Pneumonia"
    confidence = round(float(prediction if prediction > 0.5 else 1 - prediction), 3)

    return {"label": label, "confidence": confidence}
