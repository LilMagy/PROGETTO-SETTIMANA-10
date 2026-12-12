const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Errore con un "tipo" per distinguere città non trovata da errori di rete/server
export class WeatherError extends Error {
  constructor(type, message) {
    super(message);
    this.type = type; // "not_found" | "generic"
  }
}

async function request(endpoint, cityName) {
  if (!API_KEY) {
    throw new WeatherError(
      "generic",
      "Chiave API mancante: imposta VITE_WEATHER_API_KEY nel file .env"
    );
  }

  const params = new URLSearchParams({
    q: cityName,
    appid: API_KEY,
    units: "metric",
    lang: "it",
  });

  let response;
  try {
    response = await fetch(`${BASE_URL}/${endpoint}?${params}`);
  } catch {
    throw new WeatherError("generic", "Errore di rete, riprova.");
  }

  if (response.status === 404) {
    throw new WeatherError("not_found", "Città non trovata, riprova");
  }
  if (!response.ok) {
    throw new WeatherError("generic", "Errore del server, riprova.");
  }

  try {
    return await response.json();
  } catch {
    throw new WeatherError("generic", "Risposta non valida dal server.");
  }
}

// Meteo attuale + previsioni a 5 giorni (ogni 3 ore)
export async function fetchCityWeather(cityName) {
  const [current, forecast] = await Promise.all([
    request("weather", cityName),
    request("forecast", cityName),
  ]);
  return { current, forecast };
}
