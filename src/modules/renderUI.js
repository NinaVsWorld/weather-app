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

// master renderUI function
