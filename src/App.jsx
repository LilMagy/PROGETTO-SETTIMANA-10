import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import CityDetail from "./pages/CityDetail.jsx";
import NotFound from "./pages/NotFound.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/meteo/:cityName" element={<CityDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  );
}
