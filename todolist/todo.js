let topHeading=document.querySelector("h1")
let input=document.querySelector("input")
let ol=document.querySelector("ol")
let buttton=document.querySelector("button")
let date = document.getElementById("date")
let completedList = document.getElementById("Completed-list")
let deleteList  = document.getElementById("delete-list")
buttton.onclick = addItems;

function addItems(){
    let li=document.createElement("li")
    let spanText= document.createElement("span")
    let spanDeadline=document.createElement("span")
    //button to complete the todo item
    let completedButton = document.createElement("button");
    //button to delete the todo item
    let deleteButton =document.createElement("button");
    

    //text in the span tag contain the input value and the dealline
    spanText.textContent=input.value;
    spanDeadline.textContent="--------->Deadline is, "+ date.value;    
    completedButton.innerText="completed"
    completedButton.addEventListener('click',addToCompleted);
    deleteButton.innerText="delete"
    deleteButton.addEventListener("click",removeToDeleted)
    console.log(date.value)
   //append the node to the li tag
    console.log(spanText)

       li.appendChild(spanText);
       li.appendChild(spanDeadline);
       li.appendChild(completedButton);
       li.appendChild(deleteButton);
       ol.appendChild(li);
} 
function addToCompleted(event)
{
    textToBeAdded=event.target.parentElement.childNodes[0].innerText
    event.target.parentElement.remove();  
   //  let spanCompleted=document.createElement("span")
   //  spanCompleted.innerText=textToBeAdded;
   //  completedList.appendChild(spanCompleted)

     var lists= document.createElement("p")
     lists.innerText = textToBeAdded
     completedList.appendChild(lists)
     
    
}
function removeToDeleted(event)
{
   textToBeAdded =event.target.parentElement.childNodes[0].innerText
   event.target.parentElement.remove();
}