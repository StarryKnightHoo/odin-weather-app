import "./styles.css";
import { searchLocation } from "./modules/searchLocation.js";
import { toggleUnits } from "./modules/toggleUnits.js";
import { displayWeather } from "./modules/displayWeather.js";
import { getWeather } from "./modules/getWeather.js";

searchLocation();
toggleUnits();
const hey = await getWeather("Vancouver");
displayWeather(hey);