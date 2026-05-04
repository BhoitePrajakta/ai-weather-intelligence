"""AI Weather Agent for intelligent weather analysis."""

from langchain_openai import AzureChatOpenAI
from langchain_core.prompts import ChatPromptTemplate

from app.config import settings
from app.sample_data import get_sample_current, get_sample_forecast


class WeatherAgent:
    """AI-powered weather intelligence agent."""

    def __init__(self):
        self.llm = AzureChatOpenAI(
            azure_endpoint=settings.AZURE_OPENAI_API_BASE,
            azure_deployment=settings.AZURE_OPENAI_DEPLOYMENT_NAME,
            api_version=settings.AZURE_OPENAI_API_VERSION,
            api_key=settings.AZURE_OPENAI_API_KEY,
            temperature=0.3,
        )

    async def query(self, question: str, city: str) -> dict:
        """Process natural language weather query."""
        current = get_sample_current(city)
        forecast = get_sample_forecast(city)

        prompt = ChatPromptTemplate.from_messages([
            ("system", """You are an AI Weather Intelligence Analyst. Provide clear, actionable weather insights.
            
Rules:
- Include temperatures in both Celsius and Fahrenheit
- Give specific timing for weather events
- Provide practical recommendations
- Mention any weather alerts or concerns
- Be concise but thorough"""),
            ("human", """Current weather for {city}:
{current_data}

7-day forecast:
{forecast_data}

User question: {question}

Provide a comprehensive answer with analysis and recommendations."""),
        ])

        chain = prompt | self.llm
        result = await chain.ainvoke({
            "city": city,
            "current_data": str(current),
            "forecast_data": str(forecast),
            "question": question,
        })

        return {
            "city": city,
            "answer": result.content,
            "current_weather": current,
            "forecast": forecast,
        }

    async def analyze(self, city: str, analysis_type: str = "general") -> str:
        """Generate AI analysis for weather patterns."""
        current = get_sample_current(city)
        forecast = get_sample_forecast(city)

        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a weather analyst. Provide a detailed {analysis_type} weather analysis with trends, insights, and recommendations."),
            ("human", "City: {city}\nCurrent: {current}\nForecast: {forecast}"),
        ])

        chain = prompt | self.llm
        result = await chain.ainvoke({
            "analysis_type": analysis_type,
            "city": city,
            "current": str(current),
            "forecast": str(forecast),
        })
        return result.content

    async def get_recommendations(self, city: str) -> str:
        """Get activity recommendations based on weather."""
        current = get_sample_current(city)

        prompt = ChatPromptTemplate.from_messages([
            ("system", "Based on the current weather conditions, suggest 5 activities. Be specific and practical. Include timing suggestions."),
            ("human", "Weather in {city}: {weather}"),
        ])

        chain = prompt | self.llm
        result = await chain.ainvoke({"city": city, "weather": str(current)})
        return result.content
