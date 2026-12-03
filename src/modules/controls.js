import { loadAllData } from "./processing.js";
import {
  clearForcastSection,
  clearHourlyForcast,
  renderUI,
  showError,
  toggle,
} from "./renderUI.js";
import {
  getSavedLocation,
  setSavedLocation,
  saveLatestLocation,
} from "./weather.js";

const form = document.querySelector("form");
const searchBar = document.getElementById("search");
const loading = document.getElementById("load");

let currentWeather;
let weekForcast;
let hourlyForcast;

export const onStart = async () => {
  loading.showModal();
  try {
    ({ currentWeather, weekForcast, hourlyForcast } = await loadAllData(
      getSavedLocation().trim(),
    ));
    renderUI(currentWeather, weekForcast, hourlyForcast);
  } catch (error) {
    showError();
  } finally {
    loading.close();
  }
};

// the driver
export const onSubmit = async () => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    loading.showModal();
    try {
      if (!searchBar.value) {
        return;
      }
      setSavedLocation(searchBar.value);
      const location = getSavedLocation().trim();
      ({ currentWeather, weekForcast, hourlyForcast } =
        await loadAllData(location));

      clearForcastSection();
      clearHourlyForcast();
      renderUI(currentWeather, weekForcast, hourlyForcast);
      saveLatestLocation(location);
    } catch (error) {
      showError(searchBar.value);
    } finally {
      loading.close();
    }
  });
};

// toggle weather units
export const toggleUnits = () => {
  toggle.addEventListener("change", () => {
    if (!currentWeather) {
      return;
    }
    clearForcastSection();
    clearHourlyForcast();
    renderUI(currentWeather, weekForcast, hourlyForcast);
  });
};
