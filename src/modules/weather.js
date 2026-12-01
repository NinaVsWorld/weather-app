export class WeatherObject {
  constructor({
    address,
    currentTemp,
    maxTemp,
    minTemp,
    uvIndex,
    condition,
    description,
    humidity,
    icon,
    dateTime,
    feelsLike,
  } = {}) {
    this.address = address;
    this.currentTemp = currentTemp;
    this.maxTemp = maxTemp;
    this.minTemp = minTemp;
    this.uvIndex = uvIndex;
    this.condition = condition;
    this.description = description;
    this.humidity = humidity;
    this.icon = icon;
    this.feelsLike = feelsLike;
    // only needed for forcast
    this.dateTime = dateTime;
  }
}

/**
 * savedLocation will be passed into the API call upon opening the app.
 * Saves the latest location before app was closed
 **/
let savedLocation =
  JSON.parse(localStorage.getItem("savedLocation")) || "Sydney, Australia";

export const setSavedLocation = (location) => {
    savedLocation = location;
}

export const getSavedLocation = () => {
    return savedLocation;
}

export const saveLatestLocation = (location) => {
  localStorage.setItem("savedLocation", location);
};
