# AI Weather Intelligence System 🌦️

An AI-powered weather intelligence platform that provides natural language weather queries, predictive insights, severe weather alerts, and personalized activity recommendations using Generative AI.

## Features

- **Natural Language Weather Queries**: Ask about weather in plain English
- **AI-Powered Analysis**: LLM-generated insights on weather patterns
- **Activity Recommendations**: Smart suggestions based on conditions
- **Multi-City Dashboard**: Track weather across multiple locations
- **Severe Weather Alerts**: AI-summarized weather warnings
- **Historical Pattern Analysis**: Trend detection and forecasting

## Tech Stack

### Backend
- Python 3.11+ / FastAPI
- LangChain (AI Agent)
- Azure OpenAI GPT-4o
- OpenWeatherMap API (with sample fallback)

### Frontend
- React 18 / Next.js 14
- JavaScript (No TypeScript)
- Tailwind CSS

## Getting Started

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/weather/query` | Natural language weather query |
| GET | `/api/weather/current/{city}` | Get current weather |
| GET | `/api/weather/forecast/{city}` | Get forecast |
| POST | `/api/weather/analyze` | AI weather analysis |
| GET | `/api/weather/recommendations/{city}` | Activity recommendations |

## License

MIT License
