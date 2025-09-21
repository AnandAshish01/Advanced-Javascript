//To convert Positive Number to Negative::
/*
let value = 3
let negValue = -value
console.log(negValue);
*/

//Arithematic Operator:::
/*
console.log(10 + 30);
console.log(100 - 30);
console.log(10 * 30);
console.log(100 / 30);
console.log(100 % 30);
console.log(10 ** 3);

let str1 = "Hello"
let str2 = " Ashish"
let str3 = str1 + str2;
console.log(str3); //--->Hello Ashish

console.log("1" + 2);//--->12
console.log(1 +
 "2");//--->12
console.log("1" + 2 + 2);//--->122
console.log(1 + 2 + "2");//--->32
*/

//Use braces to solve these questions::
// console.log((3 + 5) * 10 % 9); //8

//Unusual COnversion::
// console.log(+true); //1
// console.log(+"");//0


// Increment and Decrement operators::::
/*
console.log("Post Increment/Decrement:"); 
// Pahle Value Use hogi fir incr/decre hogi:
let myScore = 199
console.log(myScore);
console.log(myScore++);
console.log(myScore);

let credits = 87
console.log(credits);
console.log(credits--);
console.log(credits);


console.log("Pre Increment/Decrement:");
//Pahle value increment/decrement hogi fir Use hogi:
let accountBalance = 10000
console.log(accountBalance);
console.log(++accountBalance);
console.log(accountBalance);


let creditAmount = 8799
console.log(creditAmount);
console.log(--creditAmount);
console.log(creditAmount);
*/

//COMPARISON OPERATOR::::::(Returns Boolean Value)::
// Comparison operator::!!!!!!!!!
/* 
let num1 = 5 
let num2 = 5
let num3 = 10

console.log(num1 == num2);
console.log(num1 === num2);
console.log(num1 != num3);
console.log(num1 > num3);
console.log(num1 < num3);

// Loose not equals --> it only checks the values not datatypes:
console.log(399 != "399");
//Strict not equals --> it  checks the values and datatypes both:
console.log(399 !== "399");

// Loose equality -- only checks values not their datatypes!!
console.log("50" == 50);

// "===" checks values as well as their datatypes!!
console.log("50" === 50); 
*/

/* 
//Unusual Comarisons in different datatype conversions:::
console.log("2" > 1); //true 
console.log("02" > 1);//true

//Comparison With NULL::
console.log(null > 0); //F
console.log(null == 0);//F
console.log(null >= 0);//T -->Unsual Behaviour::
/*
The reason is thay an equality check == and comparisons > <> >= <= work differently:
Comparison convert null to number , treating it as 0,
Thats why(3) null >= 0(0 >= 0 // true) is true AND (1) null > 0( 0 > 0 ) is False..
 */

//Comparison With Undefined::
// console.log(undefined > 0); //F
// console.log(undefined < 0); //F
// console.log(undefined == 0);//F
// console.log(undefined >= 0);//F



//LOGICAL OPERATORS::::
// && --> and ..
// || --> or..
// ! --> reverse..
/* 
let isloggedin = true
let ispaid = false 

// Both must be true:
console.log(isloggedin && ispaid);

let isEmailuser = true
let isGoogleuser = false

//Atleast one must be true:
console.log(isEmailuser || isGoogleuser);

// Reverse the result:
console.log(!isEmailuser);
*/

//ASSIGNMENT OPERATORS:::::
// Assigning right value to the left::
/* 
let score = 10 + 33 

let serialNum = 10

// num1 = num1 + 5
serialNum += 10
console.log(serialNum);

serialNum -= 5;
console.log(serialNum);

serialNum *= 10
console.log(serialNum);

serialNum /= 10
console.log(serialNum);

serialNum %= 15
console.log(serialNum);

*/

//Bitwise opeartors operators works on bits::

/*
 pahle ye numbers ko bits me convert karta hai 
 fir operations bits pe hi hote hain:
 */
//(& And): operator(dono 1 to 1 otherwise 0):::
console.log(5 & 7);

//(| or): operator(ek bhi 1 to 1  ):::
console.log(5 | 8);

//(~ not) inverts the single number::
console.log(~5);

// (^ xor) both diff then 1 same then 0::
console.log(5 ^ 8);

//left shift opr-- shift binary position to left(<<) by given no of postions::
let num1 = 5
console.log(num1 << 3)

//Right shift opr-- shift binary position to right>> by given no of postions::
let num2 = 5
console.log(num2 >> 3)



