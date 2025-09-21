//Function: A block of code that performs any particular task & can be executed again again:

function sayMyName() {
  console.log("A");
  console.log("S");
  console.log("H");
  console.log("I");
  console.log("S");
  console.log("H");
}
sayMyName; // Reference to the function:
// sayMyName(); //Execution of the func.. calling a func..

//Function to add two nos::
// function addTwoNumbers(num1, num2){
//     console.log(num1 + num2);
// }
// addTwoNumbers(5, 7); // Execution of the func :

/*
When we pass value inside the function defination , it  is 
called parameter & when pass it to function call 
it is called argument.
*/

//console.log() & return difference::
function addTwoNumbers(num1, num2){
    console.log(num1 + num2);
}
// const result =  addTwoNumbers(10, 20)

/*Here result is showing undefined because  its value not returned in the function
 insted printed */
// console.log("Result", result);



//Anything written after return statement in a func will not get executed ::
function addTwoNumbers(num1, num2) {
  //    let result = num1 + num2
  //    return result
  return num1 + num2;
  console.log("Ashish");
}
// //Jab bhi return kare to kisi bhi variable me store kar sakte hain::
// const result = addTwoNumbers(10, 20);
// console.log("Result", result);

//We need to print the value either inside or outside the function::
function greetUserMessage(username = "Sam"){
  if(!username){
    console.log("Please Enter Uername");
    return
  }
  return `${username} just logged in`
}
// console.log(greetUserMessage("Ashish"));
// console.log(greetUserMessage(""));//OP:- Just logged in
// console.log(greetUserMessage());//OP:- undefined just logged in


