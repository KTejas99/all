// sessionStorage --> aapke browser ke andar data store karta hai jo delete  hoga tab band krne pr aur refresh krne pr nahi hoga

// sessionStorage --> browser ke andar data store karta hai 
// lekin tab close hone par data delete ho jata hai

// store data - setItem
// fetch data - getItem
// remove data - removeItem
// update data - setItem
// clear data - clear


// NOTE: Storage {IsThisFirstTime_Log_From_LiveServer: 'true', length: 1} --> IsThisFirstTime_Log_From_LiveServer is showing for extention live server ignore this

// store data - setItem
sessionStorage.setItem("name", "tejas");

sessionStorage.setItem("friend", "harsh");
// Storage {name: 'tejas', friend: 'harsh', length: 2}




// fetch data - getItem
let val = sessionStorage.getItem("friend");
console.log(val);




// remove data - removeItem
sessionStorage.setItem("temp", "data");
// Storage {name: 'tejas', friend: 'harsh', temp: 'data', length: 3}

sessionStorage.removeItem("temp");
// Storage {name: 'tejas', friend: 'harsh', length: 2}





// update data - setItem
sessionStorage.setItem("friend", "vedant");
// Storage {name: 'tejas', friend: 'vedant', length: 2}




// clear data - clear
sessionStorage.clear();
// Storage {length: 0}









// store array and obj in sessionStorage
sessionStorage.setItem("cities", JSON.stringify(["mumbai", "jaipur", "nashik"]));
// Storage {cities: '["mumbai","jaipur","nashik"]', length: 1}



console.log(JSON.parse(sessionStorage.getItem("cities")));
// (3) ['mumbai', 'jaipur', 'nashik']



sessionStorage.setItem("obj", JSON.stringify({age: 45, name: "Tejas"}));
// Storage {cities: '["mumbai","jaipur","nashik"]', obj: '{"age":45,"name":"Tejas"}', length: 2}


console.log(JSON.parse(sessionStorage.getItem("obj")));
// {age: 45, name: 'Tejas'}
