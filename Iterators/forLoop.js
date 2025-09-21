//for::
 
//---> Synatx::
// for (let i = 0; i < 10; i++) {
//     const element = i;
//     console.log(i);
// }


//---> Another example::
// for (let i = 0; i < 10; i++) {
//     const element = i;

//     if(i == 5){
//         console.log("Yay! We get 5!!");
        
//     }
//     console.log(i);
// }

//---> Loops inside loop:::
// for (let i = 0; i <= 10; i++) {
//     console.log(`Outer Loop value: ${i}`);
//     for (let j = 0; j <= 10; j++) {
//         // console.log(`Inner Loop value ${j} and inner loop ${i}`);
        
//     }
// }


//---> Printing table from 1 to 10:::
// for (let i = 1; i <= 10; i++) {
//     console.log(`Outer Loop value: ${i}`);
//     for (let j = 1; j <= 10; j++) {
//         console.log(i + '*' + j + '=' + i*j) 
//     }
// }


//---> Printing table for 15:::
// for (let i = 1; i <= 10; i++) {
//     console.log(15 + "*" + i + "=" + 15*i);
// }

//-->Iterationan array using for loop:::
// let myArr = ["Thor", "Ironman", "Superman"]
// console.log(myArr.length);
// for (let i = 0; i < myArr.length; i++) {
//     console.log(myArr[i]);
// }

//break and continue::

//break :-->takes the control out of the loop and goes to the next line of code after the loop:
// for (let i = 0; i < 10; i++) {
//     if(i == 5){
//         console.log(`Detected 5`);
//         break
//     }
//     console.log(`Value if i is ${i}`);
    
// }

//continue:-->skips the current iteration and goes to the next one:
// for (let i = 0; i < 10; i++) {
//     if(i == 5){
//         console.log(`Detected 5`);
//         continue
//     }
//     console.log(`Value if i is ${i}`);
    
// }