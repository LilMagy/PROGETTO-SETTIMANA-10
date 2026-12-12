import { Link } from "react-router-dom";

export default function FavoriteCityCard({ city, active = false }) {
  return (
    <Link
      to={`/meteo/${encodeURIComponent(city)}`}
      className={`fav-pill${active ? " active" : ""}`}
    >
      {city}
    </Link>
  );
}
