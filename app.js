const form = document.querySelector("#search-form");
const placeInput = document.querySelector("#place");
const status = document.querySelector("#status");
const results = document.querySelector("#results");

const weatherNames = {
  0: ["Selkeää", "☀️"], 1: ["Enimmäkseen selkeää", "🌤️"], 2: ["Puolipilvistä", "⛅"], 3: ["Pilvistä", "☁️"],
  45: ["Sumua", "🌫️"], 48: ["Kuuraa ja sumua", "🌫️"], 51: ["Heikkoa tihkua", "🌦️"], 53: ["Tihkua", "🌦️"], 55: ["Voimakasta tihkua", "🌧️"],
  61: ["Heikkoa sadetta", "🌦️"], 63: ["Sadetta", "🌧️"], 65: ["Voimakasta sadetta", "🌧️"], 71: ["Heikkoa lumisadetta", "🌨️"], 73: ["Lumisadetta", "🌨️"], 75: ["Voimakasta lumisadetta", "❄️"],
  80: ["Sadekuuroja", "🌦️"], 81: ["Sadekuuroja", "🌧️"], 82: ["Voimakkaita sadekuuroja", "⛈️"], 95: ["Ukkosta", "⛈️"], 96: ["Ukkosta ja rakeita", "⛈️"], 99: ["Voimakasta ukkosta", "⛈️"]
};

function describe(code) { return weatherNames[code] ?? ["Sää vaihtelee", "🌡️"]; }
function dateLabel(isoDate) {
  return new Intl.DateTimeFormat("fi-FI", { weekday: "long", day: "numeric", month: "numeric" }).format(new Date(`${isoDate}T12:00:00`));
}

async function loadWeather(place) {
  status.textContent = "Haetaan paikkakuntaa ja ennustetta…";
  results.setAttribute("aria-busy", "true");
  results.replaceChildren();
  try {
    const geoUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
    geoUrl.search = new URLSearchParams({ name: place, count: "1", language: "fi", format: "json" });
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) throw new Error("Paikkakunnan haku epäonnistui. Yritä hetken päästä uudelleen.");
    const geoData = await geoResponse.json();
    const location = geoData.results?.[0];
    if (!location) throw new Error("Paikkakuntaa ei löytynyt. Tarkista kirjoitusasu ja yritä uudelleen.");

    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.search = new URLSearchParams({
      latitude: location.latitude, longitude: location.longitude, timezone: "auto", forecast_days: "5",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      current: "temperature_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code"
    });
    const forecastResponse = await fetch(forecastUrl);
    if (!forecastResponse.ok) throw new Error("Säätietojen haku epäonnistui. Yritä hetken päästä uudelleen.");
    const forecast = await forecastResponse.json();
    const currentDescription = describe(forecast.current.weather_code)[0].toLowerCase();
    document.querySelector("#forecast-heading").textContent = `Sää paikkakunnalla ${location.name}`;
    status.textContent = `${location.name}${location.admin1 ? `, ${location.admin1}` : ""}: nyt ${Math.round(forecast.current.temperature_2m)} °C ja ${currentDescription}. Tuntuu kuin ${Math.round(forecast.current.apparent_temperature)} °C. Tuuli ${Math.round(forecast.current.wind_speed_10m)} km/h.`;
    results.replaceChildren(...forecast.daily.time.map((day, index) => {
      const [condition, icon] = describe(forecast.daily.weather_code[index]);
      const card = document.createElement("article");
      card.className = "day-card";
      card.setAttribute("aria-label", `${dateLabel(day)}: ${condition}`);
      const heading = document.createElement("h3"); heading.textContent = dateLabel(day);
      const symbol = document.createElement("div"); symbol.className = "day-icon"; symbol.setAttribute("aria-hidden", "true"); symbol.textContent = icon;
      const temp = document.createElement("p"); temp.className = "temp"; temp.textContent = `${Math.round(forecast.daily.temperature_2m_min[index])}° – ${Math.round(forecast.daily.temperature_2m_max[index])}°`;
      const details = document.createElement("p"); details.className = "details"; details.textContent = `${condition} · sateen mahdollisuus ${forecast.daily.precipitation_probability_max[index] ?? "–"} %`;
      card.append(heading, symbol, temp, details);
      return card;
    }));
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : "Säätietoja ei saatu haettua.";
  } finally {
    results.setAttribute("aria-busy", "false");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const place = placeInput.value.trim();
  if (place) loadWeather(place);
});
loadWeather(placeInput.value);
