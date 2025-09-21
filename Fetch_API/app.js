const URL = "https://catfact.herokuapp.com/facts";
const factPara = document.querySelector("#fact")
const btn = document.querySelector("#btn")

//Using Async-Await::
const getFacts = async () => {
    console.log("Getting data...");
    let response =  await fetch(URL)
    console.log(response); //json format
    let data = await response.json()
    factPara.innerText = data[0].fact; 
    
}

//Using promise-chaining::
// function getFacts() {
//     fetch(URL)
//      .then((re) =>{
//         return resizeBy.json()
//      })
//      .then((data) => {
//         console.log(data)
//         factPara.innerText = data[2].text
        
//      })
// }

btn.addEventListener("click", getFacts)
