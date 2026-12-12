// Ora locale della città (OpenWeather dà timezone in secondi di scarto da UTC)
export function formatCityTime(unixSeconds, timezoneOffset) {
  const d = new Date((unixSeconds + timezoneOffset) * 1000);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function formatRelative(targetUnix, nowUnix) {
  const diffMin = Math.round((targetUnix - nowUnix) / 60);
  const abs = Math.abs(diffMin);
  const hours = Math.round(abs / 60);
  const label = abs < 60 ? `${abs} min` : `${hours} ${hours === 1 ? "ora" : "ore"}`;
  return diffMin >= 0 ? `tra ${label}` : `${label} fa`;
}

export function formatToday() {
  const long = new Intl.DateTimeFormat("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  const monthYear = new Intl.DateTimeFormat("it-IT", {
    month: "long",
    year: "numeric",
  }).format(new Date());
  return { long, monthYear };
}

// Per ogni giorno prende la previsione più vicina all'ora attuale (come nel mockup)
export function dailyForecastAroundNow(forecastList, timezoneOffset, nowUnix) {
  const nowDate = new Date((nowUnix + timezoneOffset) * 1000);
  const nowMinutes = nowDate.getUTCHours() * 60 + nowDate.getUTCMinutes();
  const byDay = new Map();

  for (const item of forecastList) {
    const local = new Date((item.dt + timezoneOffset) * 1000);
    const dayKey = local.toISOString().slice(0, 10);
    const minutes = local.getUTCHours() * 60 + local.getUTCMinutes();
    const distance = Math.abs(minutes - nowMinutes);
    const best = byDay.get(dayKey);
    if (!best || distance < best.distance) {
      byDay.set(dayKey, { distance, item, local });
    }
  }

  return [...byDay.values()].map(({ item, local }) => ({
    label: `${String(local.getUTCDate()).padStart(2, "0")}/${String(
      local.getUTCMonth() + 1
    ).padStart(2, "0")}`,
    temp: Math.round(item.main.temp * 10) / 10,
    description: item.weather[0].description,
    icon: item.weather[0].icon,
    min: item.main.temp_min,
    max: item.main.temp_max,
  }));
}
