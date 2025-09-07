const headingList = document.querySelectorAll(".heading")

headingList.forEach(heading => {
    heading.addEventListener('click',showOrHideText)
})

function showOrHideText(event){
    console.log(event.target)
    const text = event.target .nextSibling.nextSibling;
    console.log (text)
    if (text.style.display === "none") {
        text.style.display = "block";
      } else {
        text.style.display = "none";
      }
    
}