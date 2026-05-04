"""Sample weather data for testing without API key."""

import random
from datetime import datetime, timedelta

SAMPLE_CITIES = {
    "pune": {
        "name": "Pune",
        "country": "IN",
        "lat": 18.52,
        "lon": 73.86,
        "current": {
            "temp": 32.5,
            "feels_like": 35.2,
            "humidity": 55,
            "pressure": 1012,
            "wind_speed": 12.5,
            "wind_direction": "SW",
            "visibility": 8000,
            "description": "Partly Cloudy",
            "icon": "02d",
            "uv_index": 7.2,
        },
    },
    "mumbai": {
        "name": "Mumbai",
        "country": "IN",
        "lat": 19.08,
        "lon": 72.88,
        "current": {
            "temp": 34.1,
            "feels_like": 38.5,
            "humidity": 72,
            "pressure": 1008,
            "wind_speed": 18.3,
            "wind_direction": "W",
            "visibility": 6000,
            "description": "Humid & Hazy",
            "icon": "50d",
            "uv_index": 8.5,
        },
    },
    "london": {
        "name": "London",
        "country": "GB",
        "lat": 51.51,
        "lon": -0.13,
        "current": {
            "temp": 14.2,
            "feels_like": 12.8,
            "humidity": 78,
            "pressure": 1020,
            "wind_speed": 8.5,
            "wind_direction": "NW",
            "visibility": 10000,
            "description": "Overcast",
            "icon": "04d",
            "uv_index": 3.1,
        },
    },
    "new york": {
        "name": "New York",
        "country": "US",
        "lat": 40.71,
        "lon": -74.01,
        "current": {
            "temp": 22.8,
            "feels_like": 23.5,
            "humidity": 60,
            "pressure": 1015,
            "wind_speed": 14.2,
            "wind_direction": "E",
            "visibility": 10000,
            "description": "Clear Sky",
            "icon": "01d",
            "uv_index": 5.8,
        },
    },
    "tokyo": {
        "name": "Tokyo",
        "country": "JP",
        "lat": 35.68,
        "lon": 139.69,
        "current": {
            "temp": 26.4,
            "feels_like": 28.1,
            "humidity": 65,
            "pressure": 1010,
            "wind_speed": 10.1,
            "wind_direction": "SE",
            "visibility": 9000,
            "description": "Light Rain",
            "icon": "10d",
            "uv_index": 4.2,
        },
    },
}


def get_sample_current(city: str) -> dict:
    """Get sample current weather for a city."""
    city_data = SAMPLE_CITIES.get(city.lower())
    if not city_data:
        # Generate random data for unknown cities
        city_data = {
            "name": city.title(),
            "country": "XX",
            "lat": 0,
            "lon": 0,
            "current": {
                "temp": round(random.uniform(10, 35), 1),
                "feels_like": round(random.uniform(10, 38), 1),
                "humidity": random.randint(30, 90),
                "pressure": random.randint(1005, 1025),
                "wind_speed": round(random.uniform(5, 25), 1),
                "wind_direction": random.choice(["N", "NE", "E", "SE", "S", "SW", "W", "NW"]),
                "visibility": random.randint(5000, 10000),
                "description": random.choice(["Clear Sky", "Partly Cloudy", "Overcast", "Light Rain", "Sunny"]),
                "icon": "01d",
                "uv_index": round(random.uniform(1, 10), 1),
            },
        }

    return {
        "city": city_data["name"],
        "country": city_data["country"],
        "coordinates": {"lat": city_data["lat"], "lon": city_data["lon"]},
        "current": city_data["current"],
        "timestamp": datetime.now().isoformat(),
    }


def get_sample_forecast(city: str, days: int = 7) -> dict:
    """Generate sample forecast data."""
    city_data = SAMPLE_CITIES.get(city.lower(), SAMPLE_CITIES["pune"])
    base_temp = city_data["current"]["temp"]

    forecast = []
    for i in range(days):
        date = datetime.now() + timedelta(days=i)
        forecast.append({
            "date": date.strftime("%Y-%m-%d"),
            "day": date.strftime("%A"),
            "temp_max": round(base_temp + random.uniform(-2, 4), 1),
            "temp_min": round(base_temp - random.uniform(4, 8), 1),
            "humidity": random.randint(40, 85),
            "wind_speed": round(random.uniform(5, 20), 1),
            "description": random.choice(["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Thunderstorm", "Clear"]),
            "rain_chance": random.randint(0, 80),
            "icon": random.choice(["01d", "02d", "03d", "04d", "09d", "10d"]),
        })

    return {
        "city": city_data["name"],
        "forecast": forecast,
    }


def get_sample_alerts(city: str) -> list:
    """Get sample weather alerts."""
    alerts_pool = [
        {"type": "Heat Wave", "severity": "Warning", "message": "Temperature expected to exceed 40°C. Stay hydrated and avoid outdoor activities between 11 AM - 4 PM."},
        {"type": "Thunderstorm", "severity": "Watch", "message": "Thunderstorms likely in the evening. Secure loose objects and stay indoors."},
        {"type": "Air Quality", "severity": "Advisory", "message": "AQI levels elevated. People with respiratory issues should limit outdoor exposure."},
    ]
    return random.sample(alerts_pool, k=random.randint(0, 2))
