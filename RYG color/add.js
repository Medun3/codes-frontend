var topColor = document.getElementById("top");
topColor.style.backgroundColor = "darkblue"

var redColor = document.getElementById("red");
var yellowColor = document.getElementById("yellow");
var greenColor = document.getElementById("green");

function resetColors() {
    redColor.style.backgroundColor = "white";
    yellowColor.style.backgroundColor = "white";
    greenColor.style.backgroundColor = "white";
}

function switchToRed() {
    resetColors();
    redColor.style.backgroundColor = "red";
}

function switchToYellow() {
    resetColors();
    yellowColor.style.backgroundColor = "yellow";
}

function switchToGreen() {
    resetColors();
    greenColor.style.backgroundColor = "green";
}

var interval;

function startTrafficLight() {
    var counter = 0;
    interval = setInterval(function() {
        switch (counter % 3) {
            case 0:
                switchToRed();
                break;
            case 1:
                switchToYellow();
                break;
            case 2:
                switchToGreen();
                break;
        }
        counter++;
    }, 1000); // Each color stays on for 3 seconds
}

function stopTrafficLight() {
    clearInterval(interval);
    resetColors();
}

// Start the traffic light
startTrafficLight();
