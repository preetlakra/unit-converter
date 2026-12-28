/*
1 foot = 0.3048 meters
1 gallon (US) = 3.785411784 liters
1 pound = 0.45359237 kilograms
*/

const button = document.getElementById("convert-btn")
const inputEl = document.getElementById("input-el")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")

// The metric to imperial values are worked out from the exact ones,
// so converting in both directions always agrees
const meters = 0.3048
const feet = 1 / meters

const liters = 3.785411784
const gallons = 1 / liters

const kilos = 0.45359237
const pounds = 1 / kilos

const maxInput = 1000000000000

button.addEventListener("click", renderValues)

inputEl.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        renderValues()
    }
})


// Returns a message if the input can't be converted, or "" if it is fine
function getInputError() {
    // The browser gives an empty value for text that isn't a number, like "1e"
    if (inputEl.value === "") {
        return "Please enter a number."
    }

    const input = Number(inputEl.value)

    if (input <= 0) {
        return "Please enter a number greater than 0."
    }
    if (input > maxInput) {
        return "That number is too big. The maximum is 1 trillion."
    }
    return ""
}


function convertValue(input, rate) {
    const result = input * rate

    // toFixed(3) would show very small results as 0.000
    if (result < 0.001) {
        return result.toPrecision(3)
    }
    return result.toFixed(3)
}


function renderValues() {
    const error = getInputError()

    if (error) {
        alert(error)
        return
    }

    const input = Number(inputEl.value)

    lengthEl.textContent = `${input} meters = ${convertValue(input, feet)} feet | ${input} feet = ${convertValue(input, meters)} meters`

    volumeEl.textContent = `${input} liters = ${convertValue(input, gallons)} gallons | ${input} gallons = ${convertValue(input, liters)} liters`

    massEl.textContent = `${input} kilos = ${convertValue(input, pounds)} pounds | ${input} pounds = ${convertValue(input, kilos)} kilos`
}
