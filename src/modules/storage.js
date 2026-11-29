// saves the latest current weather data
export function saveCurrentWeather(currentWeather) {
    let currentWeatherString = JSON.stringify(currentWeather)
    localStorage.setItem('currentWeather', currentWeatherString)
}

// saves current weather week forcast
export function saveWeekForcast(forcastArr) {
    let arrString = JSON.stringify(forcastArr)
    localStorage.setItem('forcast', arrString)
}

// need to rethink this