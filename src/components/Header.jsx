import { Link } from "react-router-dom";
import SearchBar from "./SearchBar.jsx";
import FavoriteCityCard from "./FavoriteCityCard.jsx";
import { FAVORITE_CITIES } from "../constants.js";
import { formatToday } from "../utils/format.js";

// Intestazione: data, ricerca e città preferite (usata in home e nel dettaglio)
export default function Header({ activeCity }) {
  const { long, monthYear } = formatToday();

  return (
    <header className="header">
      <Link to="/" className="date-block">
        <strong>{monthYear}</strong>
        <span>{long}</span>
      </Link>
      <SearchBar />
      <nav className="favorites" aria-label="Città preferite">
        {FAVORITE_CITIES.map((city) => (
          <FavoriteCityCard
            key={city}
            city={city}
            active={activeCity?.toLowerCase() === city.toLowerCase()}
          />
        ))}
      </nav>
    </header>
  );
}
