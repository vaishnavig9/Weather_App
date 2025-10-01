async function fetchWeatherData(cityName) {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=fe19d651769407038321d15c8a300f74&units=metric`; 
    
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        // City Name
        document.getElementById("city").innerHTML = data.name;

        // Temperature (already in °C)
        document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";

        // Wind speed (convert m/s to km/hr)
        document.getElementById("wind_speed").innerHTML = Math.round(data.wind.speed * 3.6) + " km/hr";

        // Humidity (%)
        document.getElementById("humidity").innerHTML = data.main.humidity + " %";

        console.log(data);

    } catch (error) {
        alert("Error: " + error.message);
    }
}

function fetchCity() {
    let cityName = document.getElementById("city_name");
    if (cityName.value === "") {
        alert("Enter a city name");
    } else {
        fetchWeatherData(cityName.value);
        cityName.value = "";
    }
}
