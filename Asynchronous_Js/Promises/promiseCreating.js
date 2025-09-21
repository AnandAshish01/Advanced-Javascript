// //Creating Promise way --1 ::
// const promiseOne = new Promise(function(resolve, reject){
//     //Do an asynk task:
//     //DB Calls, cryptography, network
//     setTimeout(function(){
//         console.log('Async task is complete');
//         resolve()
//     }, 1000)
// })
// //Consuming promise::-->.then is used for resolve.
// promiseOne.then(function(){
//     console.log("promise consumed");
    
// })


// //Creating Promise way --2 without storing into any variable ::
// new Promise(function(resolve, reject){
//         setTimeout(function(){
//             console.log('Async task 2');
//             resolve()
//         }, 2000)
// }).then(function(){
//     console.log("Promise 2 resolved");
// })

// //Promise3 --> giving parameter to resolve()::
// const promiseThree = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve({username: "Ashish Anand", age: 23})
//     }, 2000)
// })

// promiseThree.then(function(user){
//     console.log(user);
    
// })

//Promise4 :
const promiseFour = new Promise(function(params) {
    setTimeout(function(params) {
        let error = true
        if(!error){
            resolve({username: "Ashish Anand", age: 23})
        }else {
         reject("Error: Something went wrong")
        }
    }, 2000)
})
