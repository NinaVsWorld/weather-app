import "./styles.css";
import { loadAllData } from "./modules/processing.js";

let location = "Ho chi minh city";

// sanitise the string
let sanitisedLocation = encodeURIComponent(location.trim());

const { currentWeather, weekForcast } = await loadAllData(sanitisedLocation);
console.log(currentWeather);
console.log(weekForcast);
