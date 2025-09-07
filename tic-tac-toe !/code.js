var gamesquare = document.querySelectorAll('.game-square');
var gameheading = document.querySelector('#game-heading');
var restartbutton = document.querySelector('#restart-button');
var score = document.querySelector("result")
let turn = 1;
let set = 1;
restartbutton.onclick = restart;
let scores = {
  'X': 0,
  'O': 0
};

const playerWin = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]


// Add click event listener to each game square
gamesquare.forEach(function (square) {
  square.addEventListener('click', function () {
    // set player turn 
    gameheading.innerText = (set % 2 === 0) ? "Player 1's Turn" : "Player 2's Turn";
    set += 1
    // Display 'X' when clicked
    if (turn % 2 === 0) {
      square.innerText = 'O'
      // turn +=1
    }
    else {
      square.innerText = 'X'
      // turn +=1
    }
    turn += 1;
    square.disabled = true;

    if (checkWinner() || checkDraw()) {
      restartbutton.style.display = "block";
    }                                     
  });
});

function checkWinner() {
  for (let i = 0; i < playerWin.length; i++) {
    const [a, b, c] = playerWin[i];
    const squareA = gamesquare[a].innerText;
    const squareB = gamesquare[b].innerText;
    const squareC = gamesquare[c].innerText;
    if (squareA !== '' && squareA === squareB && squareB === squareC) {
      gameheading.innerText = (squareA === 'X') ? " First player won" : "Second player won"


      if (squareA=== 'X') {
        scores['X']++;
        document.getElementById('first-player').innerText += ' ✔️ ';
        document.getElementById('second-player').innerText += '  ❌ ';


      } else if (squareA=== 'O') {
        scores['O']++;
        document.getElementById('first-player').innerText += ' ❌ ';
        document.getElementById('second-player').innerText += ' ✔️ ';

      }

      if (scores['X'] === 3 || scores['O'] === 3) {
        alert((scores['X'] === 3) ? 'First player WON!' : 'Second player WON!');
        // alert('First player WON!')

        restart(scores)
        document.getElementById("first-player").innerText = "First Player:"
        document.getElementById("second-player").innerText = "Second Player:"
      }

       restart();
      // disabled the button   
      gamesquare.forEach((sqr) => {
        sqr.disabled = true;
      })
      return true;
    }
  }
  return false;
}


function checkDraw() {
  let all = true;
  for (let i = 0; i < gamesquare.length; i++) {
    if (gamesquare[i].innerText === '') {
      all = false;
      break; // If any square is still empty, exit loop
    }
  }
  if (all && !checkWinner()) {
    // If all squares are filled and no winner is found, it's a draw
    gameheading.innerText = 'Game Draw';
    // restartbutton.style.display = "block"
    return true;
  }
  return false; // Not a draw yet
}
function restart() {

  gamesquare.forEach(square => {
    square.innerText = '';
    square.disabled = false;
  });
  turn = 1;
  gameheading.innerText = "Player 1's Turn";
  restartbutton.style.display = "none";
}