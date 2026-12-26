console.log("This is our Script")



let result = {
  "tag": "",
  "free": true,
  "role": false,
  "user": "krushnagovardhane2029",
  "email": "krushnagovardhane2029@gmail.com",
  "score": 0.64,
  "state": "deliverable",
  "domain": "gmail.com",
  "reason": "valid_mailbox",
  "status": "valid",
  "mx_found": true,
  "catch_all": null,
  "disposable": false,
  "smtp_check": true,
  "sub_status": null,
  "explanation": "The mail server confirmed that this mailbox exists.",
  "did_you_mean": "",
  "format_valid": true,
  "bounce_probability": null,
  "recommended_action": "send",
  "catch_all_resolution": null
}

let input = document.querySelector("#email")
let btn = document.querySelector("#btn")

let container = document.querySelector(".result-show")


btn.addEventListener("click", async (e) => {
  e.preventDefault();
  let email = input.value
  const key = "ema_live_KIOkCDgxg4ccX9UULYe8kPi8Nhzza7lqjVaHPm6N"

  let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`
  let response = await fetch(url)
  let result = await response.json()
  let str = ""
  for (let key of Object.keys(result)) {
    str = str + `<div>${key} : ${result[key]}</div>`
  }
  container.innerHTML = str
})

