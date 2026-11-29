export class WeatherObject {
    constructor(address, currentTemp, maxTemp, 
        minTemp, uvIndex, condition, 
        description, humidity, icon) {
        this.address = address
        this.currentTemp = currentTemp
        this.maxTemp = maxTemp
        this.minTemp = minTemp
        this.uvIndex = uvIndex
        this.condition = condition
        this.description = description
        this.humidity = humidity
        this.icon = icon
    }
}

export let currentWeather;
export let currentWeatherForcast;
