import "./styles.css";
import { loadAllData } from "./modules/processing.js";
import { renderCurrentWeather, renderWeekForcast } from "./modules/renderUI.js";

let location = "Sydney,Australia";

// sanitise the string
let sanitisedLocation = encodeURIComponent(location.trim());

const { currentWeather, weekForcast } = await loadAllData(sanitisedLocation);
console.log(currentWeather);
console.log(weekForcast);

renderCurrentWeather(currentWeather);
renderWeekForcast(weekForcast);