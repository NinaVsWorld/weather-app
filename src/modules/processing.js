import { WeatherObject } from "./weather.js";

// get weather data when given location string
const getWeather = async (location) => {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&elements=datetime,temp,tempmax,tempmin,uvindex,conditions,description,icon,humidity,feelslike,hours`,
  );
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  return await response.json();
};

// get all weather data to reduce API calls
export const loadAllData = async (location) => {
  const weatherData = await getWeather(location);
  const currentWeather = setCurrentWeather(weatherData);
  const weekForcast = setWeekForcast(weatherData);
  const hourlyForcast = setHourlyForcast(weatherData);
  return { currentWeather, weekForcast, hourlyForcast };
};

const setCurrentWeather = (response) => {
  return new WeatherObject({
    address: getAddress(response),
    currentTemp: getTemp(response),
    maxTemp: getMaxTemp(response),
    minTemp: getMinTemp(response),
    uvIndex: getUV(response),
    condition: getCurrentCondition(response),
    description: getDescription(response),
    humidity: getHumidity(response),
    icon: getIcon(response),
    feelsLike: getFeelsLike(response),
    dateTime: getDateTime(response),
  });
};

const setWeekForcast = (response) => {
  const days = response.days;
  const upcomingWeather = [];
  for (let i = 1; i < days.length; i++) {
    let day = days[i];
    const dayObj = createUpcomingTemp(day, day.tempmax);
    upcomingWeather.push(dayObj);
  }
  return upcomingWeather;
};

const setHourlyForcast = (response) => {
  const hours1 = response.days[0].hours;
  const hours2 = response.days[1].hours;
  // 48hr hourly data
  const hours = hours1.concat(hours2);
  const upcomingWeather = [];
  for (const hour of hours) {
    const hourObj = createUpcomingTemp(hour, hour.temp);
    upcomingWeather.push(hourObj);
  }
  return upcomingWeather;
};

const createUpcomingTemp = (obj, tempType) => {
  const temp = tempType;
  const icon = obj.icon;
  const dateTime = obj.datetime;
  return new WeatherObject({
    currentTemp: temp,
    icon: icon,
    dateTime: dateTime,
  });
};

const getAddress = (response) => {
  return response.address;
};

const getCurrentCondition = (response) => {
  return response.currentConditions.conditions;
};

const getDescription = (response) => {
  return response.days[0].description;
};

const getTemp = (response) => {
  return response.currentConditions.temp;
};

const getUV = (response) => {
  return response.currentConditions.uvindex;
};

const getMinTemp = (response) => {
  return response.days[0].tempmin;
};

const getMaxTemp = (response) => {
  return response.days[0].tempmax;
};

const getHumidity = (response) => {
  return response.currentConditions.humidity;
};

const getIcon = (response) => {
  return response.currentConditions.icon;
};

const getFeelsLike = (response) => {
  return response.currentConditions.feelslike;
};

const getDateTime = (response) => {
  return response.currentConditions.datetime;
};
