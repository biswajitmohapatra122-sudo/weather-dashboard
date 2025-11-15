// ===== API KEYS =====
const WEATHER_API_KEY = "YOUR_WEATHER_API_KEY"; // OpenWeatherMap
const NEWS_API_KEY = "YOUR_NEWS_API_KEY"; // NewsAPI.org

// ===== HELPER: WEATHER =====
function getWeather(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_API_KEY}`;

    fetch(url)
    .then(res => res.json())
    .then(data => {
        document.getElementById("city-name").textContent = `${data.name}, ${data.sys.country}`;
        document.getElementById("weather-desc").textContent = data.weather[0].description;
        document.getElementById("temp").textContent = Math.round(data.main.temp) + "°";
        document.getElementById("range").textContent = `High ${Math.round(data.main.temp_max)}° • Low ${Math.round(data.main.temp_min)}°`;
        document.getElementById("humidity").textContent = data.main.humidity + "%";
        document.getElementById("wind").textContent = (data.wind.speed * 3.6).toFixed(2) + " KpH";
    })
    .catch(err => console.error(err));
}

function requestLocation() {
    if (!navigator.geolocation) {
        alert("Geolocation not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            getWeather(pos.coords.latitude, pos.coords.longitude);
        },
        () => {
            alert("Location permission denied.");
        }
    );
}

// ===== HELPER: NEWS =====
function getNews() {
    const url = `https://newsapi.org/v2/top-headlines?country=us&pageSize=5&apiKey=${NEWS_API_KEY}`;

    fetch(url)
    .then(res => res.json())
    .then(data => {
        const newsList = document.getElementById("news-list");
        newsList.innerHTML = "";
        data.articles.forEach(article => {
            const li = document.createElement("li");
            li.innerHTML = `<a href="${article.url}" target="_blank">${article.title}</a>`;
            newsList.appendChild(li);
        });
    })
    .catch(err => console.error(err));
}

// ===== RUN ON START =====
requestLocation();
getNews();
