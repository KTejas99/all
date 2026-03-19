// localStorage --> aapke browser ke andar data store karta hai jo delete nahi hoga refresh aur tab band krne pr 


// store data - setItem
// fetch data - getItem
// remove data - removeItem
// updata data - setItem
// clear data - clear


// store data - setItem
localStorage.setItem("name", "tejas");

localStorage.setItem("friend", "harsh");
// Storage {name: 'tejas', friend: 'harsh', length: 2}




// fetch data - getItem
let val = localStorage.getItem("friend");
console.log(val);
// harsh




// remove data - removeItem
localStorage.setItem("temp", "data");
// Storage {name: 'tejas', friend: 'harsh', temp: 'data', length: 3}

localStorage.removeItem("temp");
// Storage {name: 'tejas', friend: 'harsh', length: 2}







// updata data - setItem
localStorage.setItem("friend", "vedant");
// Storage {name: 'tejas', friend: 'vedant', length: 2}




// clear data - clear
localStorage.clear();
// Storage {length: 0}







// store of array and obj
localStorage.setItem("cities", JSON.stringify(["mumbai", "jaipur", "nashik"]));
// Storage {cities: '["mumbai","jaipur","nashik"]', length: 1}

console.log(JSON.parse(localStorage.getItem("cities")));
// (3) ['mumbai', 'jaipur', 'nashik']



localStorage.setItem("obj", JSON.stringify({age: 45, name: "Tejas"}));
// Storage {obj: '{"age":45,"name":"Tejas"}', cities: '["mumbai","jaipur","nashik"]', length: 2}


console.log(JSON.parse(localStorage.getItem("obj")));
// {age: 45, name: 'Tejas'}


