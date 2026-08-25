const API_KEY ="YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const feelsLike = document.getElementById("feelsLike");
const weatherIcon = document.getElementById("weatherIcon");

const message = document.getElementById("message");


async function getWeather(city) {

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    message.textContent = "Loading weather...";

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {

            if (response.status === 404) {
                throw new Error("City not found.");
            }

            if (response.status === 401) {
                throw new Error("Invalid API key.");
            }

            throw new Error("Unable to get weather data.");
        }

        const data = await response.json();

        console.log(data);

        cityName.textContent =
            `${data.name}, ${data.sys.country}`;

        temperature.textContent =
            `${Math.round(data.main.temp)} °C`;

        condition.textContent =
            data.weather[0].description;

        humidity.textContent =
            `${data.main.humidity} %`;

        feelsLike.textContent =
            `${Math.round(data.main.feels_like)} °C`;

        const iconCode = data.weather[0].icon;

        weatherIcon.innerHTML =
            `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png"
                  alt="${data.weather[0].description}">`;

        message.textContent = "";

        weatherCard.style.display = "block";

    } catch (error) {

        message.textContent = error.message;

        console.error(error);
    }
}


searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    getWeather(city);

});


cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        const city = cityInput.value.trim();

        getWeather(city);
    }

});