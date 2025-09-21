//When we dont no nos. of arguments at the func calling time we use rest operator:::
// function calculateCartPrice(...num1){
//     return num1
// }
// console.log(calculateCartPrice(10,20,30,40,50))

//Some tricky Inputs::
function calculateCartPrice(val1, val2, ...num1){
    return num1
}
// console.log(calculateCartPrice(10,20,30,40,50))//[30, 40, 50]

//Objects inside the function::::
// const user = {
//   username: "John",
//   price: 10000000,
// };

// function handleObject(anyobject) {
//   console.log(
//     `Username is ${anyobject.username} and price is ${anyobject.price}`
//   );
// }
// handleObject(user);

// //Object be directly be passed without even declearing::
// handleObject({
//     username: "John",
//     price: 10000000,
// }
// )

// //Passing array inside a function:::
// const myArray = [500, 200, 600, 900]

// function returnSecondValue(getArray){
//     return getArray[1]
// }
// console.log(returnSecondValue(myArray));

// //Array can be directly be passed::
// console.log(returnSecondValue([500, 200, 600, 900]));

