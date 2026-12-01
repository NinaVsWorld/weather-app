import { loadAllData } from "./processing.js";
import { clearForcastSection, renderUI } from "./renderUI.js";
import { getSavedLocation, setSavedLocation } from "./weather.js";

const form = document.querySelector("form");
const searchBar = document.getElementById("search");

export const onSubmit = async () => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      if (!searchBar.value) {
        return;
      }
      setSavedLocation(searchBar.value);
      const { currentWeather, weekForcast } = await loadAllData(
        getSavedLocation().trim(),
      );

      clearForcastSection();
      renderUI(currentWeather, weekForcast);
    } catch (error) {
      // show error popup
    }
  });
};
