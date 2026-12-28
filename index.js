/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const button = document.getElementById("convert-btn")
const inputEl = document.getElementById("input-el")
let lengthEl = document.getElementById("length-el")
let volumeEl = document.getElementById("volume-el")
let massEl = document.getElementById("mass-el")

button.addEventListener("click", renderValues)

// value

const feet = 3.281
const meters = 0.3048

const gallons = 0.264
const liters = 3.78541

const pounds = 2.204
const kilos = 0.453592


function convertValue(metric){
    let input = Number(inputEl.value)
    return (input * metric).toFixed(3)
}


function renderValues() {

    let input = Number(inputEl.value)

    if (input <= 0) {
        alert("Wrong Value!")
        return  
    }else{
        lengthEl.textContent = `${input} meters = ${convertValue(feet)} feet | ${input} feet = ${convertValue(meters)} meters`

        volumeEl.textContent = `${input} liters = ${convertValue(gallons)} gallons | ${input} gallons = ${convertValue(liters)} liters`

        massEl.textContent = `${input} kilos = ${convertValue(pounds)} pounds | ${input} pounds = ${convertValue(kilos)} kilos`
    }
}