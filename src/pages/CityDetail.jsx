import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header.jsx";
import StatCard from "../components/StatCard.jsx";
import ForecastChart from "../components/ForecastChart.jsx";
import ForecastList from "../components/ForecastList.jsx";
import { HumidityIcon, RainIcon, SunIcon, ThermometerIcon, WindIcon } from "../components/Icons.jsx";
import { fetchCityWeather } from "../services/weatherApi.js";
import {
  dailyForecastAroundNow,
  formatCityTime,
  formatRelative,
} from "../utils/format.js";

export default function CityDetail() {
  const { cityName } = useParams();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ok | not_found | error
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    fetchCityWeather(cityName)
      .then((result) => {
        if (cancelled) return;
        setData(result);
        setStatus("ok");
      })
      .catch((err) => {
        if (cancelled) return;
        setStatus(err.type === "not_found" ? "not_found" : "error");
      });

    // evita di aggiornare lo stato se cambia città mentre si carica
    return () => {
      cancelled = true;
    };
  }, [cityName, attempt]);

  return (
    <div className="page">
      <Header activeCity={cityName} />

      {status === "loading" && <p className="status-msg">Caricamento…</p>}

      {status === "not_found" && (
        <div className="status-msg">
          <p>Città non trovata, riprova.</p>
          <Link className="btn" to="/">
            Torna alla home
          </Link>
        </div>
      )}

      {status === "error" && (
        <div className="status-msg">
          <p>Si è verificato un errore. Controlla la connessione e riprova.</p>
          <button className="btn" onClick={retry}>
            Riprova
          </button>
        </div>
      )}

      {status === "ok" && data && <Detail data={data} />}
    </div>
  );
}

function Detail({ data }) {
  const { current, forecast } = data;
  const tz = current.timezone;
  const now = current.dt;
  const next = forecast.list[0]; // prossima previsione, per calcolare le variazioni

  const days = dailyForecastAroundNow(forecast.list, tz, now);
  const time = formatCityTime(now, tz);
  const weather = current.weather[0];

  const windKmh = current.wind.speed * 3.6;
  const nextWindKmh = next.wind.speed * 3.6;
  const rainProb = Math.round((next.pop ?? 0) * 100);

  return (
    <div className="detail">
      <main className="detail-main">
        <div className="stats-grid">
          <StatCard
            icon={<WindIcon />}
            label="Vento"
            value={`${windKmh.toFixed(1)} km/h`}
            delta={nextWindKmh - windKmh}
            unit="km/h"
          />
          <StatCard
            icon={<RainIcon />}
            label="Probabilità di pioggia"
            value={`${rainProb.toFixed(1)} %`}
            delta={0}
            unit="%"
          />
          <StatCard
            icon={<ThermometerIcon />}
            label="Temperatura"
            value={`${current.main.temp.toFixed(1)} °C`}
            delta={next.main.temp - current.main.temp}
            unit="°C"
          />
          <StatCard
            icon={<HumidityIcon />}
            label="Umidità"
            value={`${current.main.humidity.toFixed(1)} %`}
            delta={next.main.humidity - current.main.humidity}
            unit="%"
          />
        </div>

        <ForecastChart
          data={days}
          title={`Temperature intorno alle ${time} nei prossimi giorni`}
        />

        <section className="card">
          <h2 className="chart-title">Previsioni dei prossimi giorni</h2>
          <ForecastList days={days} />
        </section>
      </main>

      <aside className="side">
        <div className="side-top">
          <div>
            <h1>{current.name}</h1>
            <p className="country">{current.sys.country}</p>
          </div>
          <span className="clock">{time}</span>
        </div>

        <div className="side-weather">
          <div>
            <p className="big-temp">{Math.round(current.main.temp)} °C</p>
            <p className="desc">{weather.description}</p>
            <p className="minmax">
              Min {Math.round(current.main.temp_min)} °C · Max{" "}
              {Math.round(current.main.temp_max)} °C
            </p>
          </div>
          <img
            className="weather-icon"
            src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
            alt={weather.main}
          />
        </div>

        <h2 className="side-title">Alba e tramonto</h2>
        <SunCard
          label="Alba"
          time={formatCityTime(current.sys.sunrise, tz)}
          relative={formatRelative(current.sys.sunrise, now)}
        />
        <SunCard
          label="Tramonto"
          time={formatCityTime(current.sys.sunset, tz)}
          relative={formatRelative(current.sys.sunset, now)}
        />
      </aside>
    </div>
  );
}

function SunCard({ label, time, relative }) {
  return (
    <div className="sun-card">
      <SunIcon />
      <div>
        <span className="sun-label">{label}</span>
        <strong className="sun-time">{time}</strong>
      </div>
      <span className="sun-rel">{relative}</span>
    </div>
  );
}
