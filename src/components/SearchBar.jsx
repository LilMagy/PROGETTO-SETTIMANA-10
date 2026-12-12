import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCityWeather } from "../services/weatherApi.js";

// La ricerca parte solo al submit. Verifica che la città esista prima di navigare,
// così in caso di errore resta visibile l'ultima vista valida.
export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const city = query.trim();
    if (!city || loading) return; // campo vuoto: nessuna azione

    setLoading(true);
    setError("");
    try {
      await fetchCityWeather(city);
      setQuery("");
      navigate(`/meteo/${encodeURIComponent(city)}`);
    } catch (err) {
      setError(
        err.type === "not_found"
          ? "Città non trovata, riprova"
          : "Errore di connessione, riprova più tardi"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="search" onSubmit={handleSubmit} role="search">
      <div className="search-field">
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca una città"
          aria-label="Nome della città"
        />
        <button type="submit" disabled={loading}>
          {loading ? "…" : "Cerca"}
        </button>
      </div>
      {error && (
        <p className="search-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
