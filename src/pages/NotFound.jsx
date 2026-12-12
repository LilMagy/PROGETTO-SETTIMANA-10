import { Link } from "react-router-dom";
import { DEFAULT_CITY } from "../constants.js";

export default function NotFound() {
  return (
    <div className="message-page">
      <h1>404</h1>
      <p>Pagina non trovata.</p>
      <div className="message-actions">
        <Link className="btn" to="/">
          Torna alla home
        </Link>
        <Link className="btn secondary" to={`/meteo/${DEFAULT_CITY}`}>
          Meteo di {DEFAULT_CITY}
        </Link>
      </div>
    </div>
  );
}
