document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("weatherResult");

    const apiKey = "f9f5896ec9f512113e2d10d0e00312ef";

    if (!city) {
        result.innerHTML = "Please enter a city name";
        return;
    }

    try {
        result.innerHTML = "Loading...";

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        if (data.cod !== 200) {
            throw new Error(data.message);
        }

        result.innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
            <p>☁ Weather: ${data.weather[0].description}</p>
        `;

    } catch (error) {
        result.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
}