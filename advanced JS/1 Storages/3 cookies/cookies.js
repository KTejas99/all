// cookies  --> ye bhi data store krta haiand aapke browser ke cookies naam ki property mein save hota hai and ye cookies concept kaam data ya light data keliye hota hai

document.cookie = "email=tajas@test.com";

document.cookie = "name=tejas";

let cookies = document.cookie;
console.log(cookies);
// email=tajas@test.com; name=tejas

// can delete this cookies in 'edit this cookie' extension