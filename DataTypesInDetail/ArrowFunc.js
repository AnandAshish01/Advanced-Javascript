//Arrow func was introduced in ES6 updates just write () => in place of function::
// const myFunc = () => {
//     let username = "Ashish Anand"
//     console.log(username);  
// }
// myFunc()


//This doesnot works with arrow function too it will throw an error and it give empty object::
// const myFunc = () => {
//     let username = "Ashish Anand"
//     console.log(username.this);  //undefined
//     console.log(this); //{}
     
// }
// myFunc()

//Explicit return:: ->Normal Syntax of Arrow Func::
// const addTwo = (num1, num2) => {
//     return num1 + num2
// }
// console.log(addTwo(10, 50));

//Implicit Return --> Dont need to write return statement and can remove curly braces::
// const addTwo = (num1, num2) => num1 + num2
// console.log(addTwo(10, 50));

//Another syntax::
// const addTwo = (num1, num2) => (num1 + num2)
// console.log(addTwo(10, 50));
/*Curly braces use hoga to return statement lagega
but agar curly braces/() use nhi hota hai  */

//Jab hum object use kar rhe ho:::--> usko parenthesis me wrap karna hota hai nhi to undefined aata hai::
// const addTwo = (num1, num2) => ({username: "Ashish"})
// console.log(addTwo(10, 50));