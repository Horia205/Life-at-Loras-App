// weather button
let btn = document.getElementById("weatherBtn");

// only home page has the button
if (btn) {
   btn.addEventListener("click", getWeather);
}

// get weather from api
function getWeather() {
  
  let url = "https://api.open-meteo.com/v1/forecast?latitude=42.50&longitude=-90.66&current=temperature_2m&temperature_unit=fahrenheit";
  
  
  fetch(url)
     .then(res => res.json())
     .then(data => {
          document.getElementById("weather").textContent = data.current.temperature_2m + "°F right now";
        })
     .catch(err => {
          document.getElementById("weather").textContent = "couldnt get the weather";
          console.log(err);
        });
}