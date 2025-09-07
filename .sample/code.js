let topHeading=document.querySelector("h1")
let changeColorButtton=document.querySelector("button")
changeColorButtton.onclick = changeColor;

let hideOrShowButton = document.querySelector("#hideOrShow")
hideOrShowButton.onclick = myFunction
let backgroundColor=document.querySelector("yellow")

function changeColor() 
{

  if (topHeading.style.color=="")
  {
     topHeading.style.color="blue"
  }
     else if (topHeading.style.color=="blue")
  {
     topHeading.style.color="green"
  }
    else if (topHeading.style.color=="green")
  {
     topHeading.style.color="blue"
  }
}
 
let listItems = document.querySelectorAll ("li")
listItems[0] .style.backgroundColor="green" ;
listItems[1].style.backgroundColor="yellow" ;
listItems[2].style.backgroundColor="Brown" ;

function myFunction()
 {
    var x = document.getElementById("myDiv");
    if (x.style.display==="none") {
        x.style.display="block";
    } else 
    {
        x.style.display="none";
    }

    if(hideOrShowButton.innerText == "Hide"){
        hideOrShowButton.innerText = "Show"
    }
    else if (hideOrShowButton.innerText == "Show"){
        hideOrShowButton.innerText = "Hide"
    }
}

let secondHeading=document.querySelector("h2")
let sizeButton=document.querySelector("size")
sizeButton.onclick = changeSize;

function changeSizeSize()
{
 document.getElementById("secondHeading").style.fontSize = "80px";

 changeSize=secondHeading.style.fontSize="70px"
}
