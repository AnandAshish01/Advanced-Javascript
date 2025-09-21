// const username = "Ashish"   // Truthy value
// const username = ""        // Falsy value
// const username = []           //Truthy value

// if(username){
//     console.log("Got the username");
// }else{
//     console.log("Dont have the username");
// }

/*
Truthy/Falsy value: Here we dont check any conditions or do any comparision 
based on a certain value , we make the decision based on the value itself
*/

/*
Falsy values::--> false, 0, -0, BigInt = 0n, "", null, undefined, NaN::
Truthy value:-->"0", "false", " ", "null", "undefined", "NaN", {}, [], true, function(){}
 */


//How to detect array is empty or not::
// Using length property::
// const fruits = []
// if(fruits.length === 0){
//     console.log("Array is empty:");
// }

//How to detect object is empty or not::
// const emptyObj = {}
// if(Object.keys(emptyObj).length === 0){
//     console.log("Object is empty:");
// }

/*
false == 0 //True
false == '' //True
0 == '' //True 
 */

 //Nullish Coalescing Operator(??) null undefined::
 /*
 The nullish coalescing operator can be seen as a special case of the
  logical OR (||) operator. The latter returns the right-hand side operand
   if the left operand is any falsy value, not only null or undefined.
  */
//  val1 = 5 ?? 10
//  val1 = null ?? 10
//  val1 = undefined ?? 10
//  val1 = null ?? 10 ?? 100

//  console.log(val1);
 
//Ternary operator::
//Syntax::-> condition ? true : false

const iceTeaPrice = 100
iceTeaPrice >= 80 ? console.log("Price is good") : console.log("Price is not good")