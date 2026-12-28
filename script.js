const apiKey = "03478b00bd83e656950731039adf7e55";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

let form = document.querySelector("form")
let btn = document.querySelector("button")
let temp = document.querySelector(".temp")
let city_name = document.querySelector(".city-name")
let humidity = document.querySelector(".humidity")
let wind_speed = document.querySelector(".wind-speed")

let city = document.querySelector("input")
console.log(city.value)

btn.addEventListener("click", async (e) => {
  e.preventDefault();

  weather(city.value)
})






async function weather(city) {
  try {
    let response = await fetch(apiurl + city + `&appid=${apiKey}`);
    let data = await response.json();
    console.log(data)
    console.log(data.main.temp)
    console.log(data.main.humidity)
    console.log(data.wind.speed)
    console.log(data.name)
    console.log(data.weather[0].main)

    if (!response.ok) {
      throw new Error("City not found")
    }
  } catch (e) {
    console.log(e)
    alert(e)
  }
}