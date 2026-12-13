import { displayWeather } from "./displayWeather.js";
import { getWeather } from "./getWeather.js";

export function searchLocation() {
    const form = document.querySelector("form");
    
    form.addEventListener("submit", (e) => {
        let input = document.querySelector("input").value
        let weather = getWeather(input);
        displayWeather(weather);
        e.preventDefault();
        form.reset();
    })
}