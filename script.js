// API URLs

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";


// HTML Elements

const form = document.getElementById("weatherForm");

const cityInput = document.getElementById("city");

const searchBtn = document.getElementById("searchBtn");

const statusBox = document.getElementById("status");

const currentWeather = document.getElementById("currentWeather");

const forecastBox = document.getElementById("forecast");


// Weather Code Mapping

const weatherCodes = {

    0: "Clear",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Cloudy",

    45: "Fog",
    48: "Depositing Rime Fog",

    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",

    56: "Freezing Drizzle",
    57: "Heavy Freezing Drizzle",

    61: "Light Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",

    66: "Freezing Rain",
    67: "Heavy Freezing Rain",

    71: "Light Snow",
    73: "Moderate Snow",
    75: "Heavy Snow",
    77: "Snow Grains",

    80: "Rain Showers",
    81: "Moderate Showers",
    82: "Heavy Showers",

    85: "Snow Showers",
    86: "Heavy Snow Showers",

    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Heavy Thunderstorm"

};


// Find City

async function findCity(name) {

    const url = `${GEO_URL}?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("The search service is not responding.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please try another city.");
    }

    const city = data.results[0];

    return {

        name: city.name,

        country: city.country,

        latitude: city.latitude,

        longitude: city.longitude

    };

}


// Get Weather

async function getWeather(lat, lon) {

    const url = `${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not load weather information.");
    }

    return await response.json();

}


// Render Current Weather

function renderCurrentWeather(city, weather) {

    const current = weather.current;

    const condition = weatherCodes[current.weather_code] || "Unknown";

    const card = document.createElement("div");

    card.className = "weather-card";

    const left = document.createElement("div");

    const cityTitle = document.createElement("h2");

    cityTitle.className = "city-name";

    cityTitle.textContent = `${city.name}, ${city.country}`;

    const description = document.createElement("p");

    description.className = "weather-description";

    description.textContent = condition;

    const temperature = document.createElement("div");

    temperature.className = "temperature";

    temperature.textContent = `${Math.round(current.temperature_2m)}°C`;

    left.append(cityTitle, description, temperature);


    const right = document.createElement("div");

    right.className = "weather-details";

    const heading = document.createElement("h3");

    heading.textContent = "Current Conditions";

    const tempInfo = document.createElement("p");

    tempInfo.textContent = `Temperature: ${current.temperature_2m}°C`;

    const updateInfo = document.createElement("p");

    updateInfo.textContent = "Live weather information";

    right.append(heading, tempInfo, updateInfo);

    card.append(left, right);

    currentWeather.replaceChildren(card);

}


// Render Forecast

function renderForecast(weather) {

    forecastBox.replaceChildren();

    const daily = weather.daily;

    daily.time.forEach((date, index) => {

        const card = document.createElement("div");

        card.className = "forecast-card";

        const day = document.createElement("h3");

        day.textContent = new Date(date + "T12:00:00").toLocaleDateString(
            "en-IN",
            {
                weekday: "short",
                day: "numeric",
                month: "short"
            }
        );

        const condition = document.createElement("p");

        condition.className = "condition";

        condition.textContent = weatherCodes[daily.weather_code[index]] || "Unknown";

        const maxTemp = document.createElement("p");

        maxTemp.className = "max-temp";

        maxTemp.textContent = `${Math.round(daily.temperature_2m_max[index])}°C`;

        const minTemp = document.createElement("p");

        minTemp.className = "min-temp";

        minTemp.textContent = `Low ${Math.round(daily.temperature_2m_min[index])}°C`;

        card.append(day, condition, maxTemp, minTemp);

        forecastBox.appendChild(card);

    });

}


// Main Search Function

async function searchWeather(cityName) {

    if (!cityName.trim()) {

        statusBox.textContent = "Please enter a city name.";

        statusBox.className = "status error";

        return;

    }

    searchBtn.disabled = true;

    searchBtn.textContent = "Loading...";

    statusBox.textContent = "Fetching weather information...";

    statusBox.className = "status";

    currentWeather.replaceChildren();

    forecastBox.replaceChildren();

    try {

        const city = await findCity(cityName);

        const weather = await getWeather(
            city.latitude,
            city.longitude
        );

        renderCurrentWeather(city, weather);

        renderForecast(weather);

        statusBox.textContent = "Weather updated successfully!";

        statusBox.className = "status success";

        localStorage.setItem("lastCity", city.name);

    }

    catch (error) {

        statusBox.textContent = error instanceof TypeError
            ? "Network problem. Please check your internet connection."
            : error.message;

        statusBox.className = "status error";

    }

    finally {

        searchBtn.disabled = false;

        searchBtn.textContent = "Search";

    }

}


// Form Submit

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const cityName = cityInput.value.trim();

    searchWeather(cityName);

});


// Load Last Searched City

window.addEventListener("DOMContentLoaded", function () {

    const lastCity = localStorage.getItem("lastCity");

    if (lastCity) {

        cityInput.value = lastCity;

        searchWeather(lastCity);

    }

});