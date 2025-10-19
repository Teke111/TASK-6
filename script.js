// DOM Selector
const button = document.querySelector("#clickBtn");
const input = document.querySelector("#nameInput");
const output = document.querySelector("#output");

// Callback Function
function displayGreeting() {
  const name = input.value;
  output.textContent = "Hello, " + name;
}

// DOM Event with callback
button.addEventListener("click", displayGreeting);
