import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import { FAVORITE_CITIES } from "../constants.js";

export default function Home() {
  return (
    <div className="page">
      <Header />
      <main className="home-main">
        <h1>App Meteo</h1>
        <p>Cerca una città qui sopra oppure scegli una delle tue preferite.</p>
        <div className="home-grid">
          {FAVORITE_CITIES.map((city) => (
            <Link
              key={city}
              to={`/meteo/${encodeURIComponent(city)}`}
              className="card home-card"
            >
              {city}
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
