import { loadAllData } from "./processing.js";
import { clearForcastSection, renderUI, showError } from "./renderUI.js";
import { getSavedLocation, setSavedLocation, saveLatestLocation } from "./weather.js";

const form = document.querySelector("form");
const searchBar = document.getElementById("search");

export const onStart = async () => {
  try {
    const { currentWeather, weekForcast } = await loadAllData(
      getSavedLocation().trim(),
    );
    renderUI(currentWeather, weekForcast);
  } catch (error) {
    showError();
  }
};

// the driver
export const onSubmit = async () => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      if (!searchBar.value) {
        return;
      }
      setSavedLocation(searchBar.value);
      const location = getSavedLocation().trim();
      const { currentWeather, weekForcast } = await loadAllData(location);

      clearForcastSection();
      renderUI(currentWeather, weekForcast);
      saveLatestLocation(location);
    } catch (error) {
      showError(searchBar.value);
    }
  });
};
