"""Weather routes."""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.sample_data import get_sample_current, get_sample_forecast, get_sample_alerts
from app.weather_agent import WeatherAgent

router = APIRouter()
agent = WeatherAgent()


class WeatherQueryRequest(BaseModel):
    question: str
    city: str


class AnalysisRequest(BaseModel):
    city: str
    analysis_type: str = "general"


@router.post("/query")
async def natural_language_query(request: WeatherQueryRequest):
    """Natural language weather query powered by AI."""
    try:
        result = await agent.query(request.question, request.city)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/current/{city}")
async def get_current_weather(city: str):
    """Get current weather for a city."""
    return get_sample_current(city)


@router.get("/forecast/{city}")
async def get_forecast(city: str, days: int = 7):
    """Get weather forecast."""
    return get_sample_forecast(city, days)


@router.get("/alerts/{city}")
async def get_alerts(city: str):
    """Get weather alerts."""
    alerts = get_sample_alerts(city)
    return {"city": city, "alerts": alerts}


@router.post("/analyze")
async def analyze_weather(request: AnalysisRequest):
    """AI-powered weather analysis."""
    try:
        analysis = await agent.analyze(request.city, request.analysis_type)
        return {"city": request.city, "analysis_type": request.analysis_type, "analysis": analysis}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/recommendations/{city}")
async def get_recommendations(city: str):
    """Get AI activity recommendations based on weather."""
    try:
        recommendations = await agent.get_recommendations(city)
        return {"city": city, "recommendations": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
