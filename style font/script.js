var para = document.querySelector("#paragraph")
     let  content = para.innerText
     let splits = content.split(' ')
 
    for ( i=0 ; i<splits.length ; i++){
        if (splits[i].length>=5) {
         console.log (splits[i])
         splits[i] = "<span style='background-color: yellow;'>" + splits[i] + "</span>";
        }
    }
     para.innerHTML = splits.join(' ');


    //  splits[i] = "<span class='highlight'>" + splits[i] + "</span>";
  