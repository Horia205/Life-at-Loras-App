// weather button
let btn = document.getElementById("weatherBtn");

// only home page has the button
if (btn) {
   btn.addEventListener("click", getWeather);
}

// get weather from api
function getWeather() {

  let weatherText = document.getElementById("weather");

  // loading message so the user knows its working (from peer review)
  weatherText.textContent = "loading weather...";
  btn.disabled = true;
  
  let url = "https://api.open-meteo.com/v1/forecast?latitude=42.50&longitude=-90.66&current=temperature_2m,wind_speed_10m,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph";
  
  
  fetch(url)
     .then(res => {

          // if the api sends back an error code go to catch
          if (!res.ok) {
             throw new Error("api error " + res.status);
          }
          return res.json();
        })
     .then(data => {

          let temp = data.current.temperature_2m;
          let wind = data.current.wind_speed_10m;
          let sky = getSky(data.current.weather_code);
          weatherText.textContent = temp + "°F right now, " + sky + ", wind " + wind + " mph";
          btn.disabled = false;

        })
     .catch(err => {
         
         // better error message
          weatherText.textContent = "sorry, couldnt get the weather right now. check your internet and try again";
          btn.disabled = false;
          console.log(err);
        });
}




// turns the weather code from the api into words
// the codes are from the open-meteo docs
function getSky(code) {
  if (code == 0) {
    return "clear sky";
  } else if (code <= 3) {
    return "partly cloudy";
  } else if (code == 45 || code == 48) {
    return "foggy";
  } else if (code >= 51 && code <= 67) {
    return "rainy";
  } else if (code >= 71 && code <= 77) {
    return "snowing";
  } else if (code >= 80 && code <= 82) {
    return "rain showers";
  } else if (code == 85 || code == 86) {
    return "snow showers";
  } else if (code >= 95) {
    return "thunderstorms";
  } else {
    return "not sure";
  }
}





// holidays list (only events page has it)
let holidayList = document.getElementById("holidays");



if (holidayList) {
   getHolidays();
}



// get the next US holidays from the nager.date api (free, no key needed)
function getHolidays() {

  let url = "https://date.nager.at/api/v3/NextPublicHolidays/US";

  fetch(url)
     .then(res => {
          if (!res.ok) {
             throw new Error("api error " + res.status);
          }
          return res.json();
        })
     .then(data => {
          // clear the loading message
          holidayList.innerHTML = "";

          // only show the first 5 holidays
          for (let i = 0; i < data.length && i < 5; i++) {
             let li = document.createElement("li");
             li.className = "list-group-item";
             // T00:00:00 so the date doesnt show up one day early
             let day = new Date(data[i].date + "T00:00:00");
             li.textContent = data[i].name + " - " + day.toDateString();
             holidayList.appendChild(li);
          }
        })
     .catch(err => {
          holidayList.innerHTML = "<li class='list-group-item'>sorry, couldnt load the holidays right now. try refreshing the page</li>";
          console.log(err);
        });
}





// event filter dropdown (only events page)
let filter = document.getElementById("eventFilter");

if (filter) {
   filter.addEventListener("change", filterEvents);
}

// hides the events that dont match the category that was picked
function filterEvents() {
  let picked = filter.value;
  let events = document.querySelectorAll("#eventList li");

  events.forEach(item => {
     if (picked == "all" || item.dataset.category == picked) {
        item.style.display = "";
     } else {
        item.style.display = "none";
     }
  });
}




// dining hall open or closed (only dining page)
let diningStatus = document.getElementById("diningStatus");

if (diningStatus) {
   checkDining();
   // check again every minute so it stays right
   setInterval(checkDining, 60000);
}

// looks at the time right now and says which meal is open
// hours are the same as the table on the dining page
function checkDining() {
  let hour = new Date().getHours();

  if (hour >= 7 && hour < 10) {
     diningStatus.textContent = "Open now: Breakfast (until 10am)";
  } else if (hour >= 11 && hour < 14) {
     diningStatus.textContent = "Open now: Lunch (until 2pm)";
  } else if (hour >= 17 && hour < 20) {
     diningStatus.textContent = "Open now: Dinner (until 8pm)";
  } else {
     diningStatus.textContent = "Closed right now, check the hours below";
  }
}