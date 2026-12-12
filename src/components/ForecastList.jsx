// Lista compatta delle previsioni giorno per giorno (con icona e descrizione)
export default function ForecastList({ days }) {
  return (
    <ul className="forecast-list">
      {days.map((d) => (
        <li key={d.label}>
          <span className="fc-day">{d.label}</span>
          <img
            src={`https://openweathermap.org/img/wn/${d.icon}.png`}
            alt={d.description}
            width="40"
            height="40"
          />
          <span className="fc-desc">{d.description}</span>
          <span className="fc-temp">{Math.round(d.temp)} °C</span>
        </li>
      ))}
    </ul>
  );
}
