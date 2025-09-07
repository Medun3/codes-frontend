var topColor = document.getElementById("top")
    topColor.style.backgroundColor = "black"

var redColor = document.getElementById("red")
var yellowColor = document.getElementById("yellow")
var greenColor = document.getElementById("green")



//var red1 = setInterval(red1Color,1000) 

 function red1Color(){
   
     redColor.style.backgroundColor = "red"
     if (redColor.style.visibility ==="visible"){
        redColor.style.visibility ="hidden"}
    else{
    //    redColor.style.visibility =="visible"
         yellowColor.style.backgroundColor = "white"
         greenColor.style.backgroundColor = "white"
    }

 }
var yellow1 = setInterval(yellow1Color,2000) 

 function yellow1Color(){
    
    yellowColor.style.backgroundColor = "yellow"

     if (yellowColor.style.visibility ==="visible"){
        yellowColor.style.visibility ="hidden"}
        else {
        //  yellowColor.style.visibility =="visible"
         redColor.style.backgroundColor = "white"
         greenColor.style.backgroundColor = "white"
        }
}

var green1 = setInterval(green1Color,3000) 

function green1Color(){
    
    greenColor.style.backgroundColor = "green"
     if (greenColor.style.visibility ==="visible"){
     greenColor.style.visibility ="hidden"}
     else {
    //  greenColor.style.visibility =="visible"
     redColor.style.backgroundColor = "white"
     yellowColor.style.backgroundColor = "white"
     }  
}
function stopTrafficLight() {
    clearTimeout(red1);
    clearTimeout(yellow1);
    clearTimeout(green1);
}
setTimeout(stopTrafficLight, 4000); 