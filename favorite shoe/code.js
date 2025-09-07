const selectBrand = document.querySelector("#select-brand");
const addButton = document.querySelector("#add");
const favoriteBrands = document.querySelector("#favorite-brands");

const brands = 
['Nike',
        'Adidas', 
             'Puma', 
                  'All Star',
                           'Fila', 
                                 'New Balance']

    for(let i = 0; i < brands.length; i++)
{
	const optionElement = document.createElement("option");
    optionElement.innerText = brands[i];
    selectBrand.appendChild(optionElement);
}

    addButton.addEventListener('click', addBrand);


//array to store the list of favorite brands
const favoriteBrandsArray = []


function addBrand(event){

		//brand refers to the selected brand in the dropdown list
    
        let brandValue = selectBrand.options[selectBrand.selectedIndex].value;
        console.log(brandValue)
    
		let brand = selectBrand.options[selectBrand.selectedIndex].text;
		if(!doesBrandExist(brand) && brandValue !== "")
    {
    	const newBrandElement = document.createElement("li");
        newBrandElement.innerText = brand;
        favoriteBrands.appendChild(newBrandElement);
        favoriteBrandsArray.push(brand);
    }
    
    
 
}



//function to check whether the brand is already added to the favorites list

function doesBrandExist(brand){
	for(let i = 0; i < favoriteBrandsArray.length; i++){
  	if(brand === favoriteBrandsArray[i]){
    	return true;
    }
  }
  return false;
}
