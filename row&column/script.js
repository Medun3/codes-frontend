var rowsInput = document.getElementById("rows")
var colsInput = document.getElementById("cols")
var submitButton = document.querySelector("#submit")
var table = document.querySelector("table");


submitButton.addEventListener('click', createTable);

function createTable(){
      const rows = rowsInput.value;
      const cols = colsInput.value;

      let count = 1;
      for(let i = 0; i < rows; i++){
            const newRow = document.createElement('tr');
            for(let j = 0; j < cols; j++){
                  const newBox = document.createElement('td');
                  newBox.innerText = count;
                  count++;
                  newRow.appendChild(newBox);
            }
            table.appendChild(newRow);
      }
}














// function added()
// {
// var sum = document.getElementById("result")
//       var number1Value= Number(row.value) 
//       var number2Value= Number(column.value)
      
//        var total =number1Value + number2Value
//       sum.innerText = total  
       


// //         for(let i = 0 ; i< row; i++){
// //         let rowVal = document.createElement('tr');
// //         for(let j = 0; j< column; j++){
// //         let colData = document.createElement('td');
// //         colData.innerHTML = "";
// //         rowVal.appendChild(colData);
// //     }
    
// //     tbody.appendChild(rowVal);
// // }
     
//       var x = document.createElement("TABLE");
//       x.setAttribute("id", "myTable");
//       document.body.appendChild(x);
    
//       var y = document.createElement("TR");
//       y.setAttribute("id", "myTr");
//       document.getElementById("myTable").appendChild(y);
    
//       var z = document.createElement("TD");
//       var t = document.createTextNode= sum
//       z.appendChild(t);
//       document.getElementById("myTr").appendChild(z)

// }  
