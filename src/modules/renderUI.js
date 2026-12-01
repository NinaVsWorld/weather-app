import { format, parse } from "date-fns";

const cityName = document.getElementById("address");
const week = document.querySelector(".week");
const templateDayCard = document.querySelector(".day");
const errorDialog = document.querySelector("dialog");
const closeErrorBtn = document.querySelector("dialog button");

const populateCityName = (obj) => {
  cityName.textContent = obj.address;
};

const populateCurrentTemp = (obj) => {
  const currentTemp = document.getElementById("temp-value");
  currentTemp.textContent = obj.currentTemp;
};

const populateCondition = (obj) => {
  const currentCondition = document.getElementById("condition");
  currentCondition.textContent = obj.condition;
};

const populateMinTemp = (obj) => {
  const minTemp = document.getElementById("mintemp");
  minTemp.textContent = `Min: ${obj.minTemp}`;
};

const populateMaxTemp = (obj) => {
  const maxTemp = document.getElementById("maxtemp");
  maxTemp.textContent = `Max: ${obj.maxTemp}`;
};

const populateFeelsLikeTemp = (obj) => {
  const feelsLike = document.getElementById("feels-like-temp");
  feelsLike.textContent = `Feels Like: ${obj.feelsLike}`;
};

const populateDescription = (obj) => {
  const description = document.getElementById("description-text");
  description.textContent = obj.description;
};

const populateUVIndex = (obj) => {
  const uvIndex = document.getElementById("uv-index");
  const uvLevel = document.getElementById("uv-level");
  const index = obj.uvIndex;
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
};

const populateHumidity = (obj) => {
  const humidityPC = document.getElementById("humidity-pc");
  humidityPC.textContent = `Humidity: ${obj.humidity}%`;
};

const populateDayForecast = (dayObj) => {
  const dayCard = templateDayCard.cloneNode(true);
  const temp = dayCard.querySelector(".day-temp-value");
  const weekDay = dayCard.querySelector(".current-day");

  dayCard.className = "day visible";

  weekDay.textContent = renderDateTime(dayObj);
  temp.textContent = dayObj.currentTemp;
  return dayCard;
  // dynamic icon import later
};

// function that returns day string from datetime
const renderDateTime = (dayObj) => {
  const dateString = dayObj.dateTime;
  const parsedDate = parse(dateString, "yyyy-MM-dd", new Date());
  return format(parsedDate, "E");
};

// render just the body
const renderCurrentWeather = (weatherObj) => {
  populateCityName(weatherObj);
  populateCurrentTemp(weatherObj);
  populateCondition(weatherObj);
  populateMinTemp(weatherObj);
  populateMaxTemp(weatherObj);
  populateFeelsLikeTemp(weatherObj);
  populateDescription(weatherObj);
  populateHumidity(weatherObj);
  populateUVIndex(weatherObj);
};

// loop thru weekForcast and render each day card
const renderWeekForcast = (weekForcastArr) => {
  weekForcastArr.forEach((day) => {
    const dayUI = populateDayForecast(day);
    week.appendChild(dayUI);
  });
};

export const renderUI = (weatherObj, weekForcastArr) => {
  renderCurrentWeather(weatherObj);
  renderWeekForcast(weekForcastArr);
};

export const clearForcastSection = () => {
  week.replaceChildren();
};

export const showError = (location) => {
  const errorMsg = document.querySelector("dialog p");

  if (!location) {
    errorMsg.textContent = `Cannot load weather data. Please refresh or try again later.`;
  } else {
    errorMsg.textContent = `Cannot load weather data for ${location}. Please refresh or try again later.`;
  }

  errorDialog.showModal();
  closeErrorBtn.addEventListener("click", () => {
    errorDialog.close();
  });
};
