export function renderInfo(processedData) {

    //Containers
    const general = document.createElement("div");
    general.classList.add("general");
    const upper = document.createElement("div");
    upper.classList.add("upper");
    const right = document.createElement("div");
    const left = document.createElement("div");
    const under = document.createElement("div");
    under.classList.add("under");

    //City
    const city = document.createElement("h1");
    city.textContent = processedData.city;
    right.appendChild(city);

    //Timezone
    const timezone = document.createElement("h3");
    timezone.textContent = processedData.timezone;
    right.appendChild(timezone);

    //Description
    const description = document.createElement("p");
    description.textContent = processedData.description;
    left.appendChild(description);

    //Days (conditions, datetime, tempmax, tempmin)
    const days = document.createElement("div");
    days.classList.add("days");
    Object.values(processedData.days).forEach(key => {
        //Create elements
        const day = document.createElement("div");
        day.classList.add("day");
        const condition = document.createElement("p");
        condition.classList.add("daily-condition");
        const datetime = document.createElement("p");
        datetime.classList.add("day-label");
        const tempmax = document.createElement("p");
        tempmax.classList.add("temp-max");
        const tempmin = document.createElement("p");
        tempmin.classList.add("temp-min");
        
        //Fill them
        condition.textContent = key.conditions;
        const newDate = new Date(key.datetime * 1000);
        datetime.textContent = newDate.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric"
        });
        tempmax.textContent = "Max: " + key.tempmax;
        tempmin.textContent = "Min: " + key.tempmin;

        //Icons
        const icon = document.createElement("i");
        const meanTemp = key.tempmin + (key.tempmax - key.tempmin) * 0.6;
        if (meanTemp <= 32) icon.classList.add("wi", "wi-snow");
        else if (meanTemp > 32 && meanTemp <= 50) icon.classList.add("wi", "wi-cloud");
        else if (meanTemp > 50 && meanTemp <= 68) icon.classList.add("wi", "wi-day-cloudy");
        else if (meanTemp > 68 && meanTemp <= 86) icon.classList.add("wi", "wi-day-sunny");
        else if (meanTemp > 86) icon.classList.add("wi", "wi-hot");

        //Append
        day.appendChild(icon);
        day.appendChild(condition);
        day.appendChild(datetime);
        day.appendChild(tempmax);
        day.appendChild(tempmin);
        days.appendChild(day);
    })
    under.appendChild(days);
    //Append
    upper.appendChild(right);
    upper.appendChild(left);
    general.appendChild(upper);
    general.appendChild(under);

    //Return it
    return general;
}

export function getWeatherClass(condition) {
  if (!condition) return null;

  const cond = condition.toLowerCase();

  if (cond.includes("rain")) return "bg-rain";
  if (cond.includes("cloud")) return "bg-cloudy";
  if (cond.includes("clear")) return "bg-clear";

  return null;
}

export function showLoading() {
  document.getElementById("loading")?.classList.remove("hidden");
}

export function hideLoading() {
  document.getElementById("loading")?.classList.add("hidden");
}