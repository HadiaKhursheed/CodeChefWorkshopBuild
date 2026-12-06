const apiKey = "cac905cd77eae3c51d416b7904d4bfc2";
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weather-icon");
const humidityValue = document.getElementById("humidity-value");
const windValue = document.getElementById("wind-value");
const weatherInfo = document.getElementById("weather-info");

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});

function getWeather() {
  const city = cityInput.value;
  if (!city) return;

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(apiUrl)
    .then((response) => response.json())
    .then((data) => {
      cityName.textContent = data.name;
      temperature.textContent = `${Math.round(data.main.temp)}°C`;
      description.textContent = data.weather[0].description;
      weatherIcon.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      humidityValue.textContent = `${data.main.humidity}%`;
      windValue.textContent = `${data.wind.speed} m/s`;

      weatherInfo.style.display = "block";
      animateWeatherInfo();
    })
    .catch((error) => {
      console.error("Error fetching weather data:", error);
      cityName.textContent = "City not found";
      weatherInfo.style.display = "none";
    });
}

function animateWeatherInfo() {
  weatherInfo.style.opacity = 0;
  let opacity = 0;
  const animation = setInterval(() => {
    if (opacity >= 1) {
      clearInterval(animation);
    }
    weatherInfo.style.opacity = opacity;
    opacity += 0.1;
  }, 50);
}
