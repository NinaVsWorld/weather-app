export class WeatherObject {
    constructor({address, currentTemp, maxTemp, 
        minTemp, uvIndex, condition, 
        description, humidity, icon, dateTime} = {}) {
        this.address = address
        this.currentTemp = currentTemp
        this.maxTemp = maxTemp
        this.minTemp = minTemp
        this.uvIndex = uvIndex
        this.condition = condition
        this.description = description
        this.humidity = humidity
        this.icon = icon
        // only needed for forcast
        this.dateTime = dateTime
    }
}

export let currentWeather
export let currentWeatherForcast
