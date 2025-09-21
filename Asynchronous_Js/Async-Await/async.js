// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() =>{
//             console.log("Weather Paper");
//             resolve(200)
//         },2000)
//     })
// }

// async function getweatherData() {
//     await api(); //1st
//     await api(); //2nd
// }
// getweatherData()

//Async-await example same of promise chianing and callback hell::
function getData(dataId) {
    return new Promise((resolve, reject) => {
    setTimeout(() =>{
        console.log("data", dataId);
        resolve("Success") 
    },3000)
     })
}

// async function getAllData() {
//     await getData(1)
//     await getData(2)
//     await getData(3)
//     await getData(4)
// }
// getAllData()
 //Use async-await for asynchronous progrramming::

 //Async function using IIFE we donmt have to call async function::
 (async function () {
    await getData(1)
    await getData(2)
    await getData(3)
    await getData(4)
})();