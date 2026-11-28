import { WeatherObject } from "./weather.js"

// get weather data when given location string
async function getWeather(location) {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=current&elements=datetime,temp,tempmax,tempmin,uvindex,conditions,description,icon,humidity`)
    if (!response.ok) {
        throw new Error(`Error: ${response.status}`)
    }
    return await response.json()
}

// this is used to set the current weather object
export async function loadWeatherData(location) {
    try {
        const weatherData = await getWeather(location)
        return setCurrentWeather(weatherData)
    } catch (error) {
        console.error(`Error: ${error.message}`)
    }
}

const setCurrentWeather = (response) => {
    const address = getAddress(response)
    const currentTemp = getTemp(response)
    const maxTemp = getMaxTemp(response)
    const minTemp = getMinTemp(response)
    const uvIndex = getUV(response)
    const condition = getCurrentCondition(response)
    const description = getDescription(response)
    const humidity = getHumidity(response)
    const icon = getIcon(response)

    return new WeatherObject(address, currentTemp, maxTemp, minTemp, uvIndex, condition, description, humidity, icon)
}

const getAddress = (response) => {
    return response.address
}

const getCurrentCondition = (response) => {
    return response.currentConditions.conditions
}

const getDescription = (response) => {
    return response.days[0].description
}

const getTemp = (response) => {
    return response.currentConditions.temp
}

const getUV = (response) => {
    return response.currentConditions.uvindex
}

const getMinTemp = (response) => {
    return response.days[0].tempmin
}

const getMaxTemp = (response) => {
    return response.days[0].tempmax
}

const getHumidity = (response) => {
    return response.currentConditions.humidity
}

const getIcon = (response) => {
    return response.currentConditions.icon
}

// eventually, make a function that loops thru days to display temp and icon for future days