// get weather data when given location string
export async function getWeather(location) {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=current&elements=datetime,temp,tempmax,tempmin,uvindex,conditions,description,icon,humidity`)

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`)
        }

        const weatherData = await response.json()

        // console log testing
        console.log(weatherData)
        console.log(getAddress(weatherData))
        console.log(getCurrentCondition(weatherData))
        console.log(getDescription(weatherData))
        console.log(getTemp(weatherData))
        console.log(getUV(weatherData))
        console.log(getMinTemp(weatherData))
        console.log(getMaxTemp(weatherData))
        console.log(getHumidity(weatherData))
        console.log(getIcon(weatherData))
    } catch(error) {
        console.error(error.message)
        // function to display error in the DOM
    }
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