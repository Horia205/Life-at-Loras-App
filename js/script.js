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
  
  let url = "https://api.open-meteo.com/v1/forecast?latitude=42.50&longitude=-90.66&current=temperature_2m&temperature_unit=fahrenheit";
  
  
  fetch(url)
     .then(res => {

          // if the api sends back an error code go to catch
          if (!res.ok) {
             throw new Error("api error " + res.status);
          }
          return res.json();
        })
     .then(data => {

          weatherText.textContent = data.current.temperature_2m + "°F right now";
          btn.disabled = false;

        })
     .catch(err => {
         
         // better error message
          weatherText.textContent = "sorry, couldnt get the weather right now. check your internet and try again";
          btn.disabled = false;
          console.log(err);
        });
}