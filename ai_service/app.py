from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict, Optional
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

app = FastAPI(title="Aqua Guardians AI Service")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class PredictionRequest(BaseModel):
    ph: float = Field(ge=0, le=14)
    turbidity: float = Field(ge=0)
    contamination_level: float = Field(ge=0, le=10)
    illness_reports: int = Field(ge=0)

class PredictionResponse(BaseModel):
    risk_level: str
    risk_score: float
    outbreak_probability: float
    risk_factors: List[str]
    recommendations: List[str]
    color: str
    requires_alert: bool

# AI Prediction Logic
def _load_or_initialize_model(self):
    """Load pre-trained model or initialize new one"""
    try:
        self.model = joblib.load('outbreak_model.pkl')
        self.is_trained = True
    except:
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)  # Fixed
        self.is_trained = False
def predict_risk(ph: float, turbidity: float, contamination: float, illness: int) -> Dict:
    risk_score = 0
    risk_factors = []
    
    # pH Analysis
    if ph < 6.5:
        risk_score += 25
        risk_factors.append(f"Low pH ({ph:.1f}) - Acidic water")
    elif ph > 8.5:
        risk_score += 20
        risk_factors.append(f"High pH ({ph:.1f}) - Alkaline water")
    
    # Turbidity Analysis
    if turbidity > 5:
        turbidity_factor = min((turbidity / 5) * 25, 30)
        risk_score += turbidity_factor
        risk_factors.append(f"High turbidity ({turbidity:.1f} NTU)")
    
    # Contamination Level
    contamination_factor = (contamination / 10) * 25
    risk_score += contamination_factor
    if contamination > 5:
        risk_factors.append(f"High contamination ({contamination:.1f}/10)")
    
    # Illness Reports
    if illness > 0:
        illness_factor = min(illness * 5, 20)
        risk_score += illness_factor
        risk_factors.append(f"{illness} illness cases reported")
    
    # Determine risk level
    if risk_score >= 75:
        risk_level = "CRITICAL"
        color = "#D32F2F"
        recommendations = [
            "⚠️ IMMEDIATE ACTION REQUIRED",
            "Do NOT consume water without boiling",
            "Alert all community members",
            "Contact health department"
        ]
        outbreak_prob = min(risk_score / 100, 0.95)
    elif risk_score >= 50:
        risk_level = "HIGH"
        color = "#F57C00"
        recommendations = [
            "Boil all drinking water",
            "Avoid contaminated water for cooking",
            "Monitor for symptoms",
            "Increase surveillance"
        ]
        outbreak_prob = risk_score / 100
    elif risk_score >= 30:
        risk_level = "MEDIUM"
        color = "#FBC02D"
        recommendations = [
            "Consider water filtration",
            "Continue monitoring",
            "Report symptoms immediately"
        ]
        outbreak_prob = risk_score / 150
    else:
        risk_level = "LOW"
        color = "#388E3C"
        recommendations = [
            "✓ Water quality acceptable",
            "Continue routine monitoring"
        ]
        outbreak_prob = risk_score / 200
    
    return {
        "risk_level": risk_level,
        "risk_score": round(risk_score, 1),
        "outbreak_probability": round(outbreak_prob, 3),
        "risk_factors": risk_factors,
        "recommendations": recommendations,
        "color": color,
        "requires_alert": risk_score >= 50
    }

# Endpoints
@app.get("/")
def root():
    return {
        "service": "Aqua Guardians AI Service",
        "version": "1.0.0",
        "status": "operational"
    }

@app.post("/api/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):
    result = predict_risk(
        request.ph,
        request.turbidity,
        request.contamination_level,
        request.illness_reports
    )
    return result

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "AI Service"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)