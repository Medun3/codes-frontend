var star1 = document.getElementById("star1")
var star2 = document.getElementById("star2")
var star3 = document.getElementById("star3")
var star4 = document.getElementById("star4")
var star5 = document.getElementById("star5")


star1.addEventListener("click", function() {
    switchStar(star1);
});

star2.addEventListener("click", function() {
    switchStar(star2);
});

star3.addEventListener("click", function() {
    switchStar(star3);
});

star4.addEventListener("click", function() {
    switchStar(star4);
});

star5.addEventListener("click", function() {
    switchStar(star5);
});

function switchStar (star){
    
    var stars = [star1, star2, star3, star4, star5];
    var clicked = stars.indexOf(star);

  switch(clicked){
   
    case 0:
            star1.style.backgroundColor = "yellow";
            star2.style.backgroundColor = "white";
            star3.style.backgroundColor = "white";
            star4.style.backgroundColor = "white";
            star5.style.backgroundColor = "white";
            break;
        case 1:
            star1.style.backgroundColor = "yellow";
            star2.style.backgroundColor = "yellow";
            star3.style.backgroundColor = "white";
            star4.style.backgroundColor = "white";
            star5.style.backgroundColor = "white";
            break;
        case 2:
            star1.style.backgroundColor = "yellow";
            star2.style.backgroundColor = "yellow";
            star3.style.backgroundColor = "yellow";
            star4.style.backgroundColor = "white";
            star5.style.backgroundColor = "white";
            break;
        case 3:
            star1.style.backgroundColor = "yellow";
            star2.style.backgroundColor = "yellow";
            star3.style.backgroundColor = "yellow";
            star4.style.backgroundColor = "yellow";
            star5.style.backgroundColor = "white";
            break;
        case 4:
            star1.style.backgroundColor = "yellow";
            star2.style.backgroundColor = "yellow";
            star3.style.backgroundColor = "yellow";
            star4.style.backgroundColor = "yellow";
            star5.style.backgroundColor = "yellow";
            break;
        default:
            break;
}
}
 

    