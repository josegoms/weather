import "./styles.css";
import { renderInfo, getWeatherClass, showLoading, hideLoading } from "./display.js";

//Get weather with user's entry data
async function getWeather(city) {
    try {
        showLoading();
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}%20?unitGroup=us&key=5HMCHUNUAUNLNDNT22KTBRPE9&contentType=json`);
        const cityData = await response.json();
        processingData(cityData)
    } catch (err) {
        console.log("Couldn't find city")
    } finally {
        hideLoading();
    }
}

function processingData(raw) {
    //process days
    const displayDays = Object.fromEntries(Object.entries(raw.days).slice(0, 7));
    let count = 0;
    let processedDays = {};
    while (count < 7) {
        const key = count.toString();
        let midDays =  {
            conditions: displayDays[count.toString()]["conditions"],
            datetime: displayDays[count.toString()]["datetimeEpoch"],
            tempmax: displayDays[count.toString()]["tempmax"],
            tempmin: displayDays[count.toString()]["tempmin"],
        };
        processedDays[key] = midDays;
        count = count + 1;
    }
    //address, description, timezone, days
    const processed = {
        city: raw.address,
        description: raw.description,
        timezone: raw.timezone,
        days: processedDays,
    };
    const bg = processed["days"]["0"]["conditions"];
    const bgClass = getWeatherClass(bg);
    displayAll(processed, bgClass);
}

function displayAll(processedData, bg) {

    //Clean
    const g = document.querySelector(".general")
    if (g) {
        g.remove();
    }

    //Get display
    const doneDisplay = renderInfo(processedData);

    const body = document.querySelector("body");
    body.appendChild(doneDisplay);

    //Background
    if (!body || !bg) return;

    body.classList.remove("bg-clear", "bg-cloudy", "bg-rain");
    body.classList.add(bg);
}

//Get user's response
const input = document.querySelector("form");

input.addEventListener("submit", (event) => {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(event.target);
    const city = formData.get("city");

    //Call function
    getWeather(city);
    //Reset forms
    form.reset();
})