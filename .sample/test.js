
const menShirts = [
    { color: 'red',model: 'regular fit men shirt', inStock: true },
    { color: 'blue', model: 'Oversized Men Shirt', inStock: false },
    { color: 'yellow', model: 'Casual Fit Men ShirtinStock', inStock: true },
    { color: 'green', model: 'Carrot Fit Men Jeans', inStock: true }
];

const menTshirt = [
    { color: 'yellow' ,model:'regular Fit Men Tshirt', inStock: false},
];
const womenShirts = [
    { color: 'green', model: 'Slim Fit Women Shirt', inStock: true },
    { color: 'red', model:'Casual Fit Women Shirt', inStock: false },
];

const womenJeans = [
    { color: 'blue', model:'Ankle Lenght Women Jeans', inStock: true },
    
]

function getMensShirtColors() {
    const inStockColors = menShirts.filter(shirt => shirt.inStock).map(shirt => shirt.color);
    console.log("Men's Shirt Colors in Stock:", inStockColors);
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = "Men's Shirt Colors in Stock: " + inStockColors.join(', ') ;
   
}

for (let i=0 ; i< clothingStock.length; i++){
    if ( clothingStock[i].category === "women shirt"){ 
    console.log(clothingStock[i].color)
} }

function getWomenShirtColors() {
    const colors = womenShirts.filter(shirt=>shirt.inStock).map(shirt => shirt.color);
    console.log("Women's Shirt Colors:", colors);
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = "Women's Shirt Colors: " + colors.join(', ') ;

}


// function getAvailableShirts() {
//     const availableShirts = [...womenShirts, ...menShirts].filter(shirt => shirt.inStock);
//     console.log("Available Shirts:", availableShirts);
//     const outputDiv = document.getElementById('output');
//     outputDiv.innerHTML = "<p>Available Shirts: " + availableShirts.map(shirt => shirt.color).join(', ') + "</p>";

// }