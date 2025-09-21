/*
for-each-loop it is mostly advanced & used with the arrays:: 
*/
const coding = ["js", "Array", "java", "python", "c++"];

//Here callback is normal function::
// coding.forEach( function (val)  {
//     console.log(val);

// });

//Here callback is arrow function::
// coding.forEach( (item) => {
//     console.log(item);

// });


//We can directly pass another function in place of callback:::

// function printMe (item){
//     console.log(item);

// }
// coding.forEach(printMe);


//We can give multiple parameters to the callback other than "item" only::
// coding.forEach((item, index, arr) => {
//   console.log(item, index, arr);
// });


//Handling/Iterating object inside array using for-each loop::
// const myCoding = [
//     {
//         languageName: "java",
//         languageFileName: "java"
//     },
//     {
//         languageName: "python",
//         languageFileName: "py"
//     },
//     {
//         languageName: "javascript",
//         languageFileName: "js"
//     }
// ]

// myCoding.forEach( (item) => {
//     console.log(item.languageName);
    
// })

//::::;................For-Each continued.................::::::::::::;;

//It doesnot return any value::::
const values = coding.forEach( (item) => {
    // console.log(item);
    return item
})
// console.log(values);

