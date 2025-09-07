let xp = 0;
let health = 100;
let gold = 50;
let newWeapon =

// let currentWeapons=


const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");

const xpText = document.querySelector("xpText");
const healthText = document.querySelector("healthText");
const goldText = document.querySelector("goldText");

const monsterHealthStats = document.querySelector("monsterStats");
const monsterNameText = document.querySelector("monsterName");
const monsterHealthText = document.querySelector("monsterHealth");


const weapons = [
    {
      name: "stick",power: 5
    },
    {
      name: "dagger",power: 30
    },
    {
      name: "claw hammer",power: 50
    },
    {
      name: "sword",power: 100
    }
  ]
const monsters =[
    {
        name: "slime",
        level: 2,
        health: 15
      },
      {
        name: "fanged beast",
        level: 8,
        health: 60
      },
      {
        name: "dragon",
        level: 20,
        health: 300,
      },
]

const locations =[
    {
        name: "town square",
        "button text": ["Go to store", "Go to cave", "Fight dragon"],
        "button functions": [goStore, goCave, fightDragon],
        text: "You are in the town square. You see a sign that says \"Store.\""
    },
      {
        name: "store",
        "button text": ["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go to town square"],
        "button functions": [buyHealth, buyWeapon, goTown],
        text: "You enter the store."
      },
      {
        name: "cave",
        "button text": ["Fight slime", "Fight fanged beast", "Go to town square"],
        "button functions": [fightSlime, fightBeast, goTown],
        text: "You enter the cave. You see some monsters."
      },
      {
        name: "fight",
        "button text": ["Attack", "Dodge", "Run"],
        "button functions": [attack, dodge, goTown],
        text: "You are fighting a monster."
      },
      {
        name: "kill monster",
        "button text": ["Go to town square", "Go to town square", "Go to town square"],
        "button functions": [goTown, goTown, goEasterEgg],
        text: 'The monster screams "Arg!" as it dies. You gain expereince points and find gold.',
      },
      {
        name: "lose",
        "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
        "button functions": [restart, restart, restart],
        text: "You die. ☠️"
        //  &#x2620 "emoji code"
      }

]
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragan;

function update (location){
    button1.innerText = location["button text"][0]
    button2.innerText = location["button text"][1]
    button3.innerText = location["button text"][2]
    text.innerText = location.text;
    button1.onclick = location["button functions"][0];
    button2.onclick = location["button functions"][1];
    button3.onclick = location["button functions"][2];
}
function goTown() {
    update(locations[0]);
  }
  
  function goStore() {
    update(locations[1]);
  }
  
  function goCave() {
    update(locations[2]);
  }
  


function goStore (){
    button1.innerText = "buy 10 health (10 gold)";
    button2.innerText = "buy weapon (30 gold )";
    button3.innerText = "Go to town sqaure"
    text.innerText = "you enter the store"
    button1.onclick = buyHealth;
    button2.onclick = buyWeapon;
    button3.onclick = goTown;
}

function goCave (){
    button1.innerText = "Figth slime ";
    button2.innerText = "Figth fanged beast";
    button3.innerText = "Go to town square"
    text .innerText = "you enter the store"
    button1.onclick = FigthSlime;
    button2.onclick = FigthFangedBeast;
    button3.onclick = goTown;
}   
function fightDragan(){
    button1.innerText= "Attack"
    button2.innerText ="Dodge"
    button3.innerText ="Run"
    text.innerText = "You die. "

}

function goTown() {
    button1.innerText = "Go to Store ";
    button2.innerText = "Go to Cave";
    button3.innerText = "Fight Dragran"
    text .innerText = " You are in Town Square.You see a sign that says \"Store\" "
    button1.onclick = goStore;
    button2.onclick = goCave;
    button3.onclick = fightDragan;
}

 function buyHealth(){
  // you need at least 10 gold to buy 10 health
  if (gold >= 10){
    gold -= 10;
    health += 10;
    goldText.innerText = gold;
    healthText.innerText = health;

  }
 }
 function buyWeapon() {
    if (gold < 30) {
        gold -= 30;  
        currentWeapon ++;
        goldText.innerText = gold;
        let newWeapon = weapons[currentWeapons].name;
        inventory.push(newWeapon);
        text.innerText = "You now have the "
        text.innerText += " In your inventory you have: " + inventory;

 }
}
// function FigthSlime(){

// }
// function FigthFangedBeast {

// }
