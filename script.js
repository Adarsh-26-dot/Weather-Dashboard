const apiKey = "YOUR_API_KEY";

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    document.getElementById("loading").style.display = "block";
    document.getElementById("weatherCard").style.display = "none";
    document.getElementById("error").style.display = "none";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        // Basic Information
        document.getElementById("city").innerHTML =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").innerHTML =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").innerHTML =
            data.weather[0].description;

        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        // Weather Details
        document.getElementById("feelsLike").innerHTML =
            `${Math.round(data.main.feels_like)}°C`;

        document.getElementById("humidity").innerHTML =
            `${data.main.humidity}%`;

        document.getElementById("wind").innerHTML =
            `${data.wind.speed} m/s`;

        document.getElementById("pressure").innerHTML =
            `${data.main.pressure} hPa`;

        document.getElementById("visibility").innerHTML =
            `${data.visibility / 1000} km`;

        document.getElementById("country").innerHTML =
            data.sys.country;

        // Sunrise & Sunset
        const sunrise = new Date(data.sys.sunrise * 1000);

        const sunset = new Date(data.sys.sunset * 1000);

        document.getElementById("sunrise").innerHTML =
            sunrise.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        document.getElementById("sunset").innerHTML =
            sunset.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        // Last Updated
        document.getElementById("updated").innerHTML =
            "Updated: " + new Date().toLocaleString();

        // Dynamic Background
        const weather = data.weather[0].main.toLowerCase();

        if (weather.includes("clear")) {

            document.body.style.background =
                "linear-gradient(135deg,#f7971e,#ffd200)";

        } else if (weather.includes("cloud")) {

            document.body.style.background =
                "linear-gradient(135deg,#667eea,#764ba2)";

        } else if (weather.includes("rain")) {

            document.body.style.background =
                "linear-gradient(135deg,#4b79a1,#283e51)";

        } else if (weather.includes("snow")) {

            document.body.style.background =
                "linear-gradient(135deg,#83a4d4,#b6fbff)";

        } else {

            document.body.style.background =
                "linear-gradient(135deg,#4facfe,#00c6fb)";
        }

        document.getElementById("weatherCard").style.display = "block";

    } catch (error) {

        document.getElementById("error").style.display = "block";

    } finally {

        document.getElementById("loading").style.display = "none";

    }
}

// Press Enter to Search
document.getElementById("cityInput").addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        getWeather();
    }

});