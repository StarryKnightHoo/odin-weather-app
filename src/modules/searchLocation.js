import { displayWeather } from "./displayWeather.js";
import { getWeather } from "./getWeather.js";

export function searchLocation() {
    const form = document.querySelector("form");
    
    form.addEventListener("submit", async (e) => {
        let input = document.querySelector("input").value
        let weather = await getWeather(input);
        displayWeather(weather);
        e.preventDefault();
        form.reset();
    })
}