const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelcuis = document.getElementById("toCelcuis");
const result = document.getElementById("result");
let temp;

function convert(){
if(toFahrenheit.checked){
    temp = Number(textBox.value);
    temp = temp * 9 / 5 + 32;
    result.textContent = temp + " Fahrenheit";
}
else if(toCelcuis.checked){
    temp = Number(textBox.value);
    temp = (temp - 32)*(5/9);
    result.textContent = temp.toFixed(1) + (" celcuis");
}
else{
    result.textContent = "Select a unit";
}
}