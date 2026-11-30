import { format, parse } from "date-fns";

const cityName = document.getElementById("address");

const populateCityName = (city) => {
    cityName.textContent = city;
}

const populateCurrentTemp = (temp) => {
    const currentTemp = document.getElementById("temp-value");
    currentTemp.textContent = temp;
}

const populateCondition = (condition) => {
    const currentCondition = document.getElementById("condition");
    currentCondition.textContent = condition;
}

const populateMinTemp = (temp) => {
    const minTemp = document.getElementById("mintemp");
    minTemp.textContent = `Min: ${temp}`;
}

const populateMaxTemp = (temp) => {
    const maxTemp = document.getElementById("maxtemp");
    maxTemp.textContent = `Max: ${temp}`;
}

const populateFeelsLikeTemp = (temp) => {
    const feelsLike = document.getElementById("feels-like-temp");
    feelsLike.textContent = `Feels Like: ${temp}`;
}

const populateDescription = (des) => {
    const description = document.getElementById("description-text");
    description.textContent = des;
}

const populateUVIndex = (index) => {
    const uvIndex = document.getElementById("uv-index");
    const uvLevel = document.getElementById("uv-level");
    uvIndex.textContent = `UV: ${index}`;

    if (0 <= index && index <= 2) {
        uvLevel.textContent = "Low";
    } else if (3 <= index && index <= 5) {
        uvLevel.textContent = "Moderate";
    } else if (6 <= index && index <= 7) {
        uvLevel.textContent = "High";
    } else if (8 <= index && index <= 10) {
        uvLevel.textContent = "Very High";
    } else {
        uvLevel.textContent = "Extreme";
    }
}

const populateHumidity = (humidity) => {
    const humidityPC = document.getElementById("humidity-pc");
    humidityPC.textContent = `Humidity: ${humidity}%`;
}

const populateDayForecast = (dayObj) => {
    const original = document.querySelector(".day");
    const dayCard = original.cloneNode(true);
    const temp = dayCard.querySelector(".day-temp-value");
    const weekDay = dayCard.querySelector(".current-day");

    weekDay.textContent = renderDateTime(dayObj);
    temp.textContent = dayObj.currentTemp;

    // dynamic icon import later
}

// function that returns day string from datetime
const renderDateTime = (dayObj) => {
    const dateString = dayObj.dateTime;
    const parsedDate = parse(dateString, 'yyyy-MM-dd', new Date());
    return format(parsedDate, 'E');
}

// master renderUI function
