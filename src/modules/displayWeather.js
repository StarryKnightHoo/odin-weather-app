import clearDay from "../../images/sun-svgrepo-com.svg";
import clearNight from "../../images/moon-svgrepo-com.svg";
import lightning from "../../images/lightning-bolt-svgrepo-com.svg";
import snow from "../../images/snowflake-svgrepo-com.svg";
import rain from "../../images/rain-shower-svgrepo-com.svg";
import cloudy from "../../images/cloudy-svgrepo-com.svg";


export function displayWeather(weather) {
    let nameDiv = document.querySelector(".location-name");
    let iconDiv = document.querySelector(".weather-icon");
    let tempDiv = document.querySelector(".temperature");
    let toggleButton = document.querySelector(".toggle");
    let conditionDiv = document.querySelector(".condition");

    nameDiv.textContent = weather.address;
    conditionDiv.textContent = weather.condition;

    if (!toggleButton.classList.contains("celsius")) {
        let temp = (weather.temperature - 32) * (5/9);
        tempDiv.textContent = temp;
    } else {
        tempDiv.textContent = weather.temperature;
    }
    
    if (weather.icon == "clear-day") {
        iconDiv.setAttribute("src", clearDay);
        iconDiv.setAttribute("alt", "clear day");
    } else if (weather.icon == "clear-night") {
        iconDiv.setAttribute("src", clearNight);
        iconDiv.setAttribute("alt", "clear night");
    } else if (weather.icon == "partly-cloudy-day" || weather.icon == "partly-cloudy-night" || 
        weather.icon == "cloudy" || weather.icon == "fog" || weather.icon == "wind") {
            iconDiv.setAttribute("src", cloudy);
            iconDiv.setAttribute("alt", "cloudy");
    } else if (weather.icon == "rain" || weather.icon == "showers-day" || weather.icon == "showers-night") {
        iconDiv.setAttribute("src", rain);
        iconDiv.setAttribute("alt", "rain");
    } else if (weather.icon == "thunder-rain" || weather.icon == "thunder-showers-day" || weather.icon == "thunder-showers-night") {
        iconDiv.setAttribute("src", lightning);
        iconDiv.setAttribute("alt", "thunder");
    } else {
        iconDiv.setAttribute("src", snow);
        iconDiv.setAttribute("alt", "snow");
    }
}