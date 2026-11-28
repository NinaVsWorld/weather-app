import { loadWeatherData } from "./modules/processing.js";

let location = 'Ho chi minh city'

// sanitise the string
let sanitisedLocation = encodeURIComponent(location.trim());
const obj = await loadWeatherData(sanitisedLocation);
console.log(obj)