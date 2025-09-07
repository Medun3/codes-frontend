
var topColor = document.getElementById("top")
topColor.style.backgroundColor = "black"

let redLight = document.querySelector("#red");
let yellowLight = document.querySelector("#yellow");
let greenLight = document.querySelector("#green");

function activateRed(){
    redLight.style.backgroundColor = "red";
    greenLight.style.backgroundColor = "white";
    yellowLight.style.backgroundColor = "white";

    setTimeout(activateGreen, 2000);

}

function activateGreen(){
    redLight.style.backgroundColor = "white";
    greenLight.style.backgroundColor = "green";
    yellowLight.style.backgroundColor = "white";

    setTimeout(activateYellow, 2000);
    
}

function activateYellow(){
    redLight.style.backgroundColor = "white";
    greenLight.style.backgroundColor = "white";
    yellowLight.style.backgroundColor = "yellow";

    setTimeout(activateRed, 2000);
    
}

activateRed();