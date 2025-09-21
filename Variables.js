// Variabe - A named memory loaction !! memory location jisko hum apne hisab kuch naam dete hain..

const accountId = 1235464
let accountEmail = "ashish@google.com"
var accountPassword = "55773399"
accountCity = "New York"
let accountState;
/* 
// Updation or reassignment to constant value is not allowed:
accountId = 94848488
console.log(accountId);
*/

//Updation of let and var:
accountEmail = "anand@gmail.com"
accountPassword = "20202020"
accountCity = "Delhi"

console.log(accountEmail);
console.log(accountPassword);
console.log(accountCity);

//Multiple logs can be replaced by a single Table:
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

/*
Prefer not to use var 
because of issue in block scope and functional scope:
*/