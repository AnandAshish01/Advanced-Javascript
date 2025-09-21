//callbacks::

// function sum(a, b) {
//     console.log(a + b);
// } 

// function calculator(a, b, sum) {
//     sum(a, b);
// }

// console.log(calculator(10, 20, sum));

// //Callback hell --> nesting of callbacks one below another::
// function getData(dataId) {
//     setTimeout( () => {
//         console.log();
        
//     })
// }

//CallbackHell::

function getData(dataId, getNextData) {
    setTimeout(() =>{
        console.log("data", dataId);
        if(getNextData) {
            getNextData();
        }
        
    },2000)
}

//callback hell::
getData(1, ()=> {
    console.log("Getting data2 ...");
    getData(2, () => {
            console.log("Getting data3 ...");
        getData(3, ()=> {
                console.log("Getting data4 ...");
            getData(4, ()=> {

            })
        })
    })
})

//peromise solves the problem of callbackhell
