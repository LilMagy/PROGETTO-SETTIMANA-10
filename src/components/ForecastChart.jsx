import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Grafico delle temperature dei prossimi giorni
export default function ForecastChart({ data, title }) {
  return (
    <section className="card chart-card">
      <h2 className="chart-title">{title}</h2>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8b8" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#14b8b8" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#c9d3da" />
            <XAxis dataKey="label" />
            <YAxis unit="°" domain={["auto", "auto"]} />
            <Tooltip formatter={(v) => [`${v} °C`, "Temperatura"]} />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="#14b8b8"
              strokeWidth={3}
              fill="url(#tempFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
