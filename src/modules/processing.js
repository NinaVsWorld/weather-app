// get weather data when given location string
export async function getWeather(location) {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=current&elements=datetime,temp,tempmax,tempmin,uvindex,conditions,description`)

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`)
        }

        const weatherData = await response.json()
        console.log(weatherData)
    } catch(error) {
        console.error(error.message)
    }
}