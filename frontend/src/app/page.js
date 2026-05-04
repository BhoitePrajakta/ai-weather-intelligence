"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

const QUICK_QUESTIONS = [
  "Should I carry an umbrella today?",
  "Best time for an outdoor run?",
  "Is it safe to drive today?",
  "What should I wear today?",
  "Good day for a picnic?",
  "Will there be a heatwave this week?",
];

export default function Home() {
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [aiAnswer, setAiAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeCity, setActiveCity] = useState("");

  const API = process.env.NEXT_PUBLIC_API_URL;

  const fetchWeather = async (overrideCity, overrideQuery) => {
    const searchCity = overrideCity || city;
    if (!searchCity.trim()) return;
    setIsLoading(true);
    setActiveCity(searchCity);
    const searchQuery = overrideQuery !== undefined ? overrideQuery : query;

    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${API}/api/weather/current/${searchCity}`),
        fetch(`${API}/api/weather/forecast/${searchCity}`),
      ]);
      const currentData = await currentRes.json();
      const forecastData = await forecastRes.json();
      setWeather(currentData);
      setForecast(forecastData.forecast || []);

      if (searchQuery.trim()) {
        const aiRes = await fetch(`${API}/api/weather/query`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: searchQuery, city: searchCity }),
        });
        const aiData = await aiRes.json();
        setAiAnswer(aiData.answer || "");
      } else {
        const aiRes = await fetch(`${API}/api/weather/recommendations/${searchCity}`);
        const aiData = await aiRes.json();
        setAiAnswer(aiData.recommendations || "");
      }
    } catch (error) {
      console.error("Error:", error);
      setAiAnswer("Failed to fetch weather data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const askQuestion = (question) => {
    setQuery(question);
    if (activeCity) {
      fetchWeather(activeCity, question);
    }
  };

  return (
    <main className="h-screen flex flex-col bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur border-b border-white/10 px-6 py-3 flex-shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⛅</span>
            <h1 className="text-lg font-bold">AI Weather Intelligence</h1>
          </div>
          {activeCity && weather && (
            <div className="hidden md:flex items-center gap-4 text-sm">
              <span className="bg-white/10 px-3 py-1 rounded-full">{weather.city}</span>
              <span className="text-yellow-300 font-bold">{weather.current?.temp}°C</span>
              <span className="text-white/60">{weather.current?.description}</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Search & AI Answer */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Search Bar - Always visible */}
          <div className="p-4 flex-shrink-0">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/10">
              <div className="flex gap-3 mb-3">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !query && fetchWeather()}
                  placeholder="Enter city..."
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/40 focus:ring-2 focus:ring-blue-400 focus:outline-none text-sm"
                  autoFocus
                />
                <button
                  onClick={() => fetchWeather()}
                  disabled={isLoading}
                  className="bg-blue-500 text-white px-5 py-2.5 rounded-lg hover:bg-blue-600 disabled:opacity-50 font-medium text-sm transition"
                >
                  {isLoading ? "⏳" : "Search"}
                </button>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
                  placeholder="Ask AI about weather..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/30 focus:ring-2 focus:ring-blue-400 focus:outline-none text-sm"
                />
              </div>
            </div>
          </div>

          {/* AI Answer - Prominent placement */}
          <div className="flex-1 overflow-y-auto px-4 pb-4">
            {!weather && !isLoading && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <p className="text-6xl mb-4">🌍</p>
                <h2 className="text-2xl font-bold mb-2">Weather Intelligence</h2>
                <p className="text-white/50 mb-6 max-w-md">
                  Enter a city to get AI-powered weather insights, forecasts, and personalized recommendations.
                </p>
                <div className="flex flex-wrap gap-2 justify-center max-w-lg">
                  {["Pune", "Mumbai", "London", "New York", "Tokyo"].map((c) => (
                    <button
                      key={c}
                      onClick={() => { setCity(c); fetchWeather(c, ""); }}
                      className="bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full text-sm transition"
                    >
                      📍 {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
                  <p className="text-white/60">Analyzing weather for {city}...</p>
                </div>
              </div>
            )}

            {weather && !isLoading && (
              <div className="space-y-4">
                {/* AI Answer - TOP priority */}
                {aiAnswer && (
                  <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur rounded-xl p-5 border border-blue-400/30">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg">🤖</span>
                      <h3 className="font-bold text-blue-300">AI Intelligence</h3>
                    </div>
                    <div className="text-white/90 text-sm leading-relaxed prose prose-invert prose-sm max-w-none prose-headings:text-blue-200 prose-strong:text-white prose-li:text-white/80">
                      <ReactMarkdown>{aiAnswer}</ReactMarkdown>
                    </div>
                  </div>
                )}

                {/* Quick Questions */}
                {activeCity && (
                  <div className="flex flex-wrap gap-2">
                    {QUICK_QUESTIONS.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => askQuestion(q)}
                        className="bg-white/5 hover:bg-white/15 border border-white/10 px-3 py-1.5 rounded-full text-xs text-white/70 hover:text-white transition"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {/* Current Weather Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl p-4 text-center border border-orange-500/20">
                    <p className="text-3xl font-bold text-orange-300">{weather.current.temp}°C</p>
                    <p className="text-xs text-white/50 mt-1">Feels {weather.current.feels_like}°C</p>
                    <p className="text-xs text-orange-300/70 mt-1">Temperature</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 text-center border border-blue-500/20">
                    <p className="text-3xl font-bold text-blue-300">{weather.current.humidity}%</p>
                    <p className="text-xs text-blue-300/70 mt-1">Humidity</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-xl p-4 text-center border border-green-500/20">
                    <p className="text-3xl font-bold text-green-300">{weather.current.wind_speed}</p>
                    <p className="text-xs text-white/50 mt-1">km/h {weather.current.wind_direction}</p>
                    <p className="text-xs text-green-300/70 mt-1">Wind</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-4 text-center border border-purple-500/20">
                    <p className="text-3xl font-bold text-purple-300">{weather.current.uv_index}</p>
                    <p className="text-xs text-purple-300/70 mt-1">UV Index</p>
                  </div>
                </div>

                {/* Forecast */}
                {forecast.length > 0 && (
                  <div className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
                    <h3 className="font-bold text-sm mb-3 text-white/80">📅 7-Day Forecast</h3>
                    <div className="grid grid-cols-7 gap-2">
                      {forecast.map((day, idx) => (
                        <div key={idx} className="text-center p-2 rounded-lg hover:bg-white/5 transition">
                          <p className="text-xs font-medium text-white/60">{day.day.slice(0, 3)}</p>
                          <p className="text-sm font-bold text-orange-300 mt-1">{day.temp_max}°</p>
                          <p className="text-xs text-blue-300">{day.temp_min}°</p>
                          <p className="text-xs text-white/40 mt-1">{day.description.slice(0, 6)}</p>
                          <p className="text-xs text-blue-400">💧{day.rain_chance}%</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
