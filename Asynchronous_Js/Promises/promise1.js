//Creating Promise:::

// let promise = new Promise((resolve, reject) => {
//     console.log("I am a Promise!!");
//     resolve("Success")
//     reject("Error Occured")
// })

//Promise with the function::
// function getData(dataId, getNextData) {
//     return new Promise((resolve, reject) => {
//     setTimeout(() =>{
//         console.log("data", dataId);
//         resolve("Success")
//         if(getNextData) {
//             getNextData();
//         }
        
//     },2000);
//     })
// }

// getData(101)

//How to use promise:::
const getPromise = () => {
    return new Promise((resolve, reject) => {
        console.log("I am a Promise");
        // resolve("Success")
        reject("Error")
    })
}

let promise = getPromise();

// Fulfilled::
promise.then(() =>{
    console.log("Promise Fulfilled");
    
})
 
//Rejected::
promise.catch(() =>{
    console.log("Rejected");
    
})