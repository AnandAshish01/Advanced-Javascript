function asycFun1(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data1");
            resolve("Data1 Fetched")
        },4000)
    })
}

function asycFun2(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data2");
               resolve("Data2 Fetched")
        },4000)
    })
}

//Fetching both data together:::
// console.log("Fetching Data1....");
// asycFun1().then((res)=>{
//     console.log(res);
    
// })
// console.log("Fetching Data2....");
// asycFun2().then((res)=>{
//     console.log(res);
    
// })


//Agar hume result 2 pahle ke baad chaiye to hume promise chaining karni hogi 
// since abhi dono ek saath print ho rhe hain: ek then ke andar dusra then:
// console.log("Fetching Data1....");
// asycFun1().then((res)=>{
//     console.log("Fetching data2...");
//     asycFun2().then((res) =>{})
// })

//Callbackhell problem solved through promise chaining yaha se humne function ke andar
// next callback remove kar diya and complec hell se bahar nikal gye::
function getData(dataId) {
    return new Promise((resolve, reject) => {
    setTimeout(() =>{
        console.log("data", dataId);
        resolve("Success") 
    },3000)
     })
}

// getData(1).then((res) =>{
//     console.log(res);
//     getData(2).then((res) => {
//         console.log(res);
//         getData(3).then((res) =>{
//             console.log(res);
//         })
        
//     })
// })

//Better syntax then above of above promise chaining::
getData(1)
    .then((res) =>{
        return getData(2)
})
 .then((res) =>{
    return getData(3)
 })
  .then((res) =>{
    return getData(4)
    
  })
  .then((res) =>{
    console.log("Success");
    
  })