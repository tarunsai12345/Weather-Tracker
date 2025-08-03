const apiKey = '72e610552000057fb277578ec925f0e8';
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');
const toggleUnitBtn = document.getElementById('toggleUnit');
const toggleThemeBtn = document.getElementById('toggleTheme');

let unit = 'metric';
let isDark = false;

window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('fade-up');
});

searchBtn.addEventListener('click', fetchWeather);
toggleUnitBtn.addEventListener('click', () => {
    unit = unit === 'metric' ? 'imperial' : 'metric';
    toggleUnitBtn.textContent = unit === 'metric' ? 'Switch to °F' : 'Switch to °C';
    fetchWeather();
});
toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    isDark = !isDark;
});

function fetchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        alert('Please enter a city name');
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${unit}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.cod !== 200) {
                weatherInfo.innerHTML = `<p>City not found.</p>`;
                document.body.style.backgroundImage = '';
                return;
            }

            const temp = data.main.temp;
            const humidity = data.main.humidity;
            const wind = data.wind.speed;
            const description = data.weather[0].description;
            const icon = data.weather[0].icon;
            const unitSymbol = unit === 'metric' ? '°C' : '°F';
            const windUnit = unit === 'metric' ? 'm/s' : 'mph';

            // Weather icon URL
            const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

            // Change background based on weather condition
            const mainWeather = data.weather[0].main.toLowerCase();
            const backgrounds = {
                clear: 'url(https://images.unsplash.com/photo-1501973801540-537f08ccae7b)',
                clouds: 'url(https://images.unsplash.com/photo-1502082553048-f009c37129b9)',
                rain: 'url(https://images.unsplash.com/photo-1501594907352-04cda38ebc29)',
                thunderstorm: 'url(https://images.unsplash.com/photo-1504384308090-c894fdcc538d)',
                snow: 'url(https://images.unsplash.com/photo-1608889175118-5d9db4ebbaef)',
                mist: 'url(https://images.unsplash.com/photo-1499346030926-9a72daac6c63)'
            };
            document.body.style.backgroundImage = backgrounds[mainWeather] || '';

            weatherInfo.innerHTML = `
        <img src="${iconUrl}" alt="${description}" />
        <p><strong>${data.name}</strong></p>
        <p>${description}</p>
        <p>Temperature: ${temp}${unitSymbol}</p>
        <p>Humidity: ${humidity}%</p>
        <p>Wind Speed: ${wind} ${windUnit}</p>
      `;
        })
        .catch(err => {
            console.error(err);
            weatherInfo.innerHTML = `<p>Error fetching weather.</p>`;
            document.body.style.backgroundImage = '';
        });
}

toggleUnitBtn.textContent = 'Switch to °F';