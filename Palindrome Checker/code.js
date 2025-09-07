let checkbutton = document.getElementById("button")
checkbutton.onclick = check ;
 
function check()
{
  let input = document.getElementById("input")
   let text = input.value ;
   let special = text.replace(/[^a-zA-Z0-9]/g,"");
   console.log (special);

   let splitted = special.split("")
   console.log(splitted)

   let reversed = splitted.reverse()
   console.log(reversed)

   let joined = reversed.join("")
   console.log(joined)

   let output = document.getElementById("output")
   
   if (special.toLowerCase()===joined.toLowerCase())
   {
    output.innerHTML = text + " is a palindrome"
   }
  
   else {

     output.innerHTML = text + " is not palindrome"
  } 
}
  