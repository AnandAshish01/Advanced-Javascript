/*Any datatype to Number Conversion: */

//String to number Conversion 2 cases:::
/*
let score = "333"

console.log(score);
*/

//This will get converted to the number and value will be a number ::
/*
// let valueInNumber = Number(score)
// console.log(typeof valueInNumber);
// console.log(valueInNumber); //333
// */

//But here it creates isssue it is a number in typeof but after printing shows NaN::
/*
let score = "333abcd"
let name = "Ashish" //Same as above case

console.log(score);
console.log(typeof score);

let valueInNumber = Number(score)
console.log(typeof valueInNumber); //number
// console.log(valueInNumber); //NaN
*/

//Null to number conversion::

/*
let score = null

console.log(score);
console.log(typeof score);

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber); //0
 */

//Undefined to number conversion::
/* 
let score 

console.log(score);
console.log(typeof score);

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber); //NaN
*/


//Boolean to number conversion::
/*
let score = true

console.log(score);
console.log(typeof score);

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber); //1 -->true || 0-->false
*/ 

// "33" => 33
// "33sdw" => NaN
// true =>1 & false =>0
//undefined --> nan
//null --> 0



//Other Datatype to boolean conversion::

//Number to Boolean Conversion::
/*
let isLoggedIn = 1
console.log(isLoggedIn);
console.log(typeof isLoggedIn);

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(typeof booleanIsLoggedIn);
console.log(booleanIsLoggedIn);//true
 */

//String to Boolean Conversion::

//Type--01::
/*
let isLoggedIn = "Ashish"
console.log(isLoggedIn);
console.log(typeof isLoggedIn);

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(typeof booleanIsLoggedIn);
console.log(booleanIsLoggedIn); //true
 */

//Typr--02::
/*
let isLoggedIn = ""
console.log(isLoggedIn);
console.log(typeof isLoggedIn);

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(typeof booleanIsLoggedIn);
console.log(booleanIsLoggedIn); //false
 */

//Type--03::
/*
let isLoggedIn = " "
console.log(isLoggedIn);
console.log(typeof isLoggedIn);

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(typeof booleanIsLoggedIn);
console.log(booleanIsLoggedIn); //true
*/

// Undefined to boolean --> false || Null to boolean --> false

// Numbers to String Conversion::
/*
let someNumber = 45
console.log(someNumber);
console.log(typeof someNumber);


let stringNumber = String(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber);
*/