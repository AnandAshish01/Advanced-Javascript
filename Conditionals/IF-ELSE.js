//IF::

//This conditional stmt will get executed::
// if(true){
//     console.log("This is true");
// }

//This conditional stmt will not get executed::
// if(false){
//     console.log("This is false");
// }

/* 
Conditionals check certain condition and based on that it 
executes the code::
Comparisions operators are used to to check condition ::
*/

//Example-->IF-ELSE::

// let temperature = 40
// if(temperature === 40){
//     console.log("Less than 50");
// }else{
//     console.log("Execute");
// }

//Implicit Scope--> Without Writing Scope '{}'::
// const balance = 1000
// if(balance > 500) console.log("Test");

//NEsted IF_ELSE::
// const balance = 1000
// if(balance < 500){
//     console.log("Less than 500"); 
// }
// else if(balance < 750){
//     console.log("Less than 750");
// }
// else if(balance < 900 ){
//     console.log("Less than 900");
// }
// else{
//     console.log("Less than 1500");
    
// }

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = true
const loggedInFromEmail = true

/*
Both below Codes we can check multiple conditions
 */
if(userLoggedIn && debitCard){
    console.log("Allowed to buy courses");
}

if(loggedInFromEmail || loggedInFromGoogle){
    console.log("User Logged In:");
}