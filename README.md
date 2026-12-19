# 🌤️ Weather Dashboard

A responsive Live Weather Dashboard built using HTML, CSS and JavaScript. It fetches real-time weather information and displays current conditions along with a five-day weather forecast using the Open-Meteo API.

## 🚀 Live Demo

https://rohesh08.github.io/weather-dashboard/

## ✨ Features

- Search weather by city name.
- Display current temperature and weather conditions.
- Five-day weather forecast.
- Display daily maximum and minimum temperatures.
- Real-time weather data using Fetch API.
- Asynchronous JavaScript using async/await.
- Loading messages and error handling.
- Input validation for empty searches.
- Handles invalid city names and network errors.
- Remembers the last searched city using LocalStorage.
- Responsive design for mobile and desktop devices.

## 🛠️ Technologies Used

- HTML5 – Website structure.
- CSS3 – Styling and responsive layout.
- JavaScript – Application functionality.
- Fetch API – Fetching weather data.
- Open-Meteo API – Weather and geocoding services.
- LocalStorage – Saving the last searched city.

## 📂 Project Structure

```text
weather-dashboard/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🌍 API Used

This project uses the free Open-Meteo APIs.

- Geocoding API: Finds city names and coordinates.
- Forecast API: Retrieves current weather and five-day forecast data.

Official documentation: https://open-meteo.com/

No API key is required.

## ⚙️ How to Run Locally

1. Clone this repository:

```bash
git clone https://github.com/rohesh08/weather-dashboard.git
```

2. Open the project folder in VS Code.

3. Install the Live Server extension.

4. Right-click `index.html`.

5. Select **Open with Live Server**.

6. Search for any city to view its weather information.

## ⚠️ Error Handling

The application uses try-catch-finally to handle errors.

- Empty input: Displays a message asking the user to enter a city.
- Invalid city: Displays a City not found message.
- Network failure: Displays a friendly network error.
- API failure: Checks the response status before processing JSON.
- Loading state: Disables the search button while fetching data.

## 👨‍💻 Author

**Rohesh**

GitHub: https://github.com/rohesh08

## 📄 License

This project was created for educational purposes as part of the InternCircle Full Stack Web Development internship.
