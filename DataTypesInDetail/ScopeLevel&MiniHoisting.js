/*
In a nested function child func can access the property,variable of
the parent function & this is called as closure:
*/
//Function scope::::

// function one(){
//     const username = "Ashish"

//     function Two(){
//         const website = "youtube"
//         console.log(username);
        
//     }
//     // console.log(website); // error since using it outside a function scope
//     Two()
// }
// one()

// if-else Scope::

// if(true){
//     const username = "Ashish"

//     if(username === "Ashish"){
//         const website = "youtube"
//         console.log(username);
//     }
//     // console.log(website); // error since using it outside a conditional scope
// }
// console.log(username); //will throw error since ot of scope


//***********Interesting*******************/
//It is called hoisting::

//Here  we can call a function before defination since it is mini hoisting::
console.log(addone(10));
function addone(num){
    return num + 1
}

//Here it throws error since we cant call a function before inilitization in functoion expression::
addTWo(20)
const addTWo = function(num){
    return num + 2
}
