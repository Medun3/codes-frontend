var myImage = document.getElementById("myImage")
var blinkInterval = setInterval(myGreeting,1000)

let count = 0;

function myGreeting (){
   
    if (count <= 10 && myImage.style.visibility === "visible") {
        myImage.style.visibility = "hidden";
        count++;
    } else {
        myImage.style.visibility = "visible";
    }
}
 console.log(myImage)
// Interval to toggle visibility every 500 milliseconds 
  