const headingList = document.querySelectorAll(".heading")
const iconList = document.querySelectorAll(".icon")

headingList.forEach(heading => {
    heading.addEventListener('click',showOrHideText )
})
function showOrHideText(event){
    console.log(event.target)
    const text = event.target.nextElementSibling;
    console.log(text)
    // text.style.display = "none";
    if (text.style.display === "none") {
        text.style.display = "block";
      } else {
        text.style.display = "none";
      }
}


iconList.forEach(icon =>{
    icon.addEventListener('click' , transform)
})

function transform(){
    
    
      
}