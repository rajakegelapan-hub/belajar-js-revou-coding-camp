// call variable
const redLight = document.getElementById("red");
const yellowLight = document.getElementById("yellow");
const greenLight = document.getElementById("green");
const switchBtn = document.getElementById("switchBtn");

// reset light
redLight.style.background = "red";
let current = "red";

// switch light
function switchLight () {
    

    if (current === "red") {
        current = "yellow";
        redLight.style.background = "#444";
        yellowLight.style.background = "yellow";
        greenLight.style.background = "#444";
    } 
    
    else if (current === "yellow") {
        current = "green";
        redLight.style.background = "#444";
        yellowLight.style.background = "#444";
        greenLight.style.background = "green";
    }

    else if (current === "green") {
        current = "red";
        redLight.style.background = "red";
        yellowLight.style.background = "#444";
        greenLight.style.background = "#444";
    }
}

switchBtn.addEventListener("click", switchLight);