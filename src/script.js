import { getWeather } from "./modules/processing.js";

let location = 'Ho chi minh city'

// sanitise the string
let sanitisedLocation = encodeURIComponent(location.trim());
getWeather(sanitisedLocation);