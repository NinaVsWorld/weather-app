import { format, parse } from "date-fns";

const cityName = document.getElementById("address");
const week = document.querySelector(".week");
const templateDayCard = document.querySelector(".day");
const hourly = document.querySelector(".hourly");
const templateHourCard = document.querySelector(".hour-forcast");
const errorDialog = document.querySelector("dialog");
const closeErrorBtn = document.querySelector("dialog button");
export const toggle = document.getElementById("toggle");

const populateCityName = (obj) => {
  cityName.textContent = obj.address;
};

const populateCurrentTemp = (temp, unit) => {
  const currentTemp = document.getElementById("temp-value");
  currentTemp.textContent = `${temp} °${unit}`;
};

const populateCondition = (obj) => {
  const currentCondition = document.getElementById("condition");
  currentCondition.textContent = obj.condition;
};

const populateMinTemp = (temp, unit) => {
  const minTemp = document.getElementById("mintemp");
  minTemp.textContent = `Min: ${temp} °${unit}`;
};

const populateMaxTemp = (temp, unit) => {
  const maxTemp = document.getElementById("maxtemp");
  maxTemp.textContent = `Max: ${temp} °${unit}`;
};

const populateFeelsLikeTemp = (temp, unit) => {
  const feelsLike = document.getElementById("feels-like-temp");
  feelsLike.textContent = `Feels Like: ${temp} °${unit}`;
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

const populateTimeForcast = (obj, template, renderFunc) => {
  const card = template.cloneNode(true);
  const temp = card.querySelector(".time-temp-value");
  const time = card.querySelector(".current-time");
  const icon = card.querySelector(".icon");

  loadImage(obj.icon, icon);
  card.className = `${template.className} visible`;
  time.textContent = renderFunc(obj);

  if (toggle.checked) {
    const forcastedTemp = celsiusToFahrenheit(obj.currentTemp);
    temp.textContent = `${forcastedTemp} °F`;
  } else {
    temp.textContent = `${obj.currentTemp} °C`;
  }
  return card;
  // dynamic icon import later
};

// function that returns day string from datetime
const renderDateTime = (dayObj) => {
  const dateString = dayObj.dateTime;
  const parsedDate = parse(dateString, "yyyy-MM-dd", new Date());
  return format(parsedDate, "E");
};

// renders the time for hourly forcast (i.e 10AM)
const renderHour = (hourObj) => {
  const hourString = hourObj.dateTime;
  const parsedTime = parse(hourString, "HH:mm:ss", new Date());
  return format(parsedTime, "h a");
};

// round to 1dp
const celsiusToFahrenheit = (cel) => {
  return Math.round((cel * 1.8 + 32) * 10) / 10;
};

// render just the body
const renderCurrentWeather = (weatherObj) => {
  populateCityName(weatherObj);
  populateCondition(weatherObj);
  populateDescription(weatherObj);
  populateHumidity(weatherObj);
  populateUVIndex(weatherObj);

  const container = document.querySelector(".temperature-info .icon");
  loadImage(weatherObj.icon, container);

  if (toggle.checked) {
    const currentTemp = celsiusToFahrenheit(weatherObj.currentTemp);
    const minTemp = celsiusToFahrenheit(weatherObj.minTemp);
    const maxTemp = celsiusToFahrenheit(weatherObj.maxTemp);
    const feelsLikeTemp = celsiusToFahrenheit(weatherObj.feelsLike);
    const fah = "F";
    populateCurrentTemp(currentTemp, fah);
    populateMinTemp(minTemp, fah);
    populateMaxTemp(maxTemp, fah);
    populateFeelsLikeTemp(feelsLikeTemp, fah);
  } else {
    const cel = "C";
    populateCurrentTemp(weatherObj.currentTemp, cel);
    populateMinTemp(weatherObj.minTemp, cel);
    populateMaxTemp(weatherObj.maxTemp, cel);
    populateFeelsLikeTemp(weatherObj.feelsLike, cel);
  }
};

// loop thru weekForcast and render each day card
const renderWeekForcast = (weekForcastArr) => {
  weekForcastArr.forEach((day) => {
    const dayUI = populateTimeForcast(day, templateDayCard, renderDateTime);
    week.appendChild(dayUI);
  });
};

// loop thru hourlyForcast and render each card whose time is greater than current time
const renderHourlyForcast = (currentWeather, hourlyForcast) => {
  const nowTime = currentWeather.dateTime;
  const currentHour = Number(nowTime.split(":")[0]);
  const upcomingHours = hourlyForcast.slice(currentHour + 1);

  upcomingHours.forEach((hour) => {
    const hourUI = populateTimeForcast(hour, templateHourCard, renderHour);
    hourly.appendChild(hourUI);
  });
};

export const renderUI = (weatherObj, weekForcastArr, hourlyForcast) => {
  renderCurrentWeather(weatherObj);
  renderWeekForcast(weekForcastArr);
  renderHourlyForcast(weatherObj, hourlyForcast);
};

export const clearForcastSection = () => {
  week.replaceChildren();
};

export const clearHourlyForcast = () => {
  hourly.replaceChildren();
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

// icon components map
const iconComponents = {
    "clear-day": () => import("./icons/clear-day.svg"),
    "clear-night": () => import("./icons/clear-night.svg"),
    "partly-cloudy-day": () => import("./icons/cloudy-day-1.svg"),
    "partly-cloudy-night": () => import("./icons/cloudy-night-1.svg"),
    "cloudy": () => import("./icons/cloudy-original.svg"),
    "rain": () => import("./icons/rainy-6.svg"),
    "snow": () => import("./icons/snowy-6.svg"),
    "fog": () => import("./icons/fog.svg"),
    "wind": () => import("./icons/wind.svg"),
    "snow-showers-day": () => import("./icons/snowy-1.svg"),
    "snow-showers-night:": () => import("./icons/snowy-6.svg"),
    "thunder-rain": () => import("./icons/thunder.svg"),
    "thunder-showers-day": () => import("./icons/thunder.svg"),
    "thunder-showers-night": () => import("./icons/thunder.svg"),
    "showers-day": () => import("./icons/rainy-1-day.svg"),
    "showers-night": () => import("./icons/rainy-1-night.svg")
}

const loadImage = async (weatherRecord, container) => {
    const loader = iconComponents[weatherRecord];
    if (!loader) return;

    try {
        const mod = await loader();
        const asset = mod.default;
        container.innerHTML = asset;
    } catch {
        console.error(`Failed to load icon ${weatherRecord}`);
    }
}