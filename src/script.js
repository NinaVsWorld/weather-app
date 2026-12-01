import "./styles.css";
import { loadAllData } from "./modules/processing.js";
import { renderUI } from "./modules/renderUI.js";
import { onSubmit } from "./modules/controls.js";
import { getSavedLocation } from "./modules/weather.js";

let location = "Sydney,Australia";

// sanitise the string


// try the search
onSubmit();
/*let sanitisedLocation = encodeURIComponent(getSavedLocation().trim());

const { currentWeather, weekForcast } = await loadAllData(sanitisedLocation);
console.log(currentWeather);
console.log(weekForcast);

renderUI(currentWeather, weekForcast);*/
