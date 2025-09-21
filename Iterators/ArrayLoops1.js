/*
for-of-loop::--> Here "object" is not object datatype 
here object is used in very broad term like everything
 in is object only....
 */

//---> Iteration over different datatypes:::

//For arrays::
// const arr = [1, 2, 3, 4, 5];
// for (const num of arr) {
//     console.log(num);
// }

//For strings::
// const greetings = "Hello World!";
// for (const greet of greetings) {
//   if (greet === " ") { //To remove spaces::
//     continue;
//   }
//   console.log(`Each character is ${greet}`);
// }

//Map --> its  datatype, similar to objects & it stores values in key-value pairs but it only stores the unique keys::
// const map = new Map()
// map.set('IN', "India")
// map.set('USA', "United states of America")
// map.set('Fr', "France")
// map.set('IN', "India")

// console.log(map);

//for-of-loop in map::

// for (const [key, value] of map) {
//     console.log(key, ':-', value );
// }

//for-of-loop in object::-->object is not iteratable over for-of-loop::

// const myObj = {
//     game1: 'NFS',
//     game2: 'GTA'
// }
// for (const [key, value] of myObj) {
//     console.log(key, ':-', value);
// }//op:- myObj is not iteratable...


//for-in-loop:::--> Used to iterate over the objects...

// const myObj = {
//     js: 'javascript',
//     react: 'react',
//     node: 'node',
//     rb: 'ruby'
// }

// for (const key in myObj) {
//     console.log(`${key} scortcut is for ${myObj[key]}`);
    
// }

//Can for-in-loop works with arrays::--> dont use..
// const programming = ['js', 'react', 'node', 'ruby']

// for (const key in programming) {
//     // console.log(key);//will give direct keys only:
//     console.log(programming[key]);
    
// }

//for-in-loops with map::--> Doesnot iterate over map::

// const map = new Map()
// map.set('IN', "India")
// map.set('ENG', "England")
// map.set('UN', "United Nations")
// map.set('UK', "United kingdom")

// for (const [key] in map) {
//     console.log(key);
// }