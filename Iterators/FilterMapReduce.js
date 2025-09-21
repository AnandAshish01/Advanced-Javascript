
//***********filter() ********/::
/*--> An array method it returns a new array 
and can return a value too based on some codition::
 --> True and false values..*/
// const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// const newNums = myNums.filter( (num) => num > 4)
// console.log(newNums);


//when {}/scope used it must return the value inside the scope otherwise an empty array will resulted::
// const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// const newNums = myNums.filter( (num) => {
//      num > 4
// })
// console.log(newNums);



//We can do the above code using foreach but we have to apply logics more here ::
// const newNums = []

// myNums.forEach( (num) => {
//     if (num > 4) {
//         newNums.push(num)
//     }
// })
// console.log(newNums);

//Using filter method in one line --> to print books have genre 'history'::
// const books = [
//     { title: 'Book 1', author: 'Author 1', publish: 1909, genre: 'History' },
//     { title: 'Book 2', author: 'Author 2', publish: 2002, genre: 'fiction' },
//     { title: 'Book 3', author: 'Author 3', publish: 2004, genre: 'History' },
//     { title: 'Book 4', author: 'Author 4', publish: 1990, genre: 'science' },
//     { title: 'Book 5', author: 'Author 5', publish: 2005, genre: 'non-fiction' },
//     { title: 'Book 6', author: 'Author 6', publish: 2006, genre: 'History' },
//     { title: 'Book 7', author: 'Author 7', publish: 1900, genre: 'science' },
//     { title: 'Book 8', author: 'Author 8', publish: 2008, genre: 'fiction' },
// ]
// let userBook = books.filter( (bk) => bk.genre === 'History' )
// // console.log(userBook);

// // userBook = books.filter( (bk) => {bk.publish >= 2000}) // It will result an empty array due to using of scope/{} & not using return stmt::
// userBook = books.filter( (bk) => bk.publish >= 2000 && bk.genre === 'History')
// console.log(userBook);


//***********Reduce()************ */
//-->Array callback method..,automatically return value::
//yaha bhi retur karane ki jarurat nhi hai but {}/scope use kiya to karwana hoga otherwise empty array with undefined dega::
// const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// //To add 10 to all numbers::
// // const newNums = myNumbers.map( (num) => num + 10)

// //Chaining of array callback methods::
// const newNums = myNumbers
//                 .map( (num) => num + 1)
//                 .map( (num) => num * 10)
//                 .filter( (num) => num >= 70)
// console.log(newNums);


//************Reduce************ */
/*
-->Used in shopping carts::
*/
const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

//In regular function:::
// const myTotal = myNums.reduce( function(acc, currval) {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// }, 0)
// console.log(myTotal);

//In arrow function::
// const myTotal = myNums.reduce( (acc, currval) => (acc + currval), 0)
// console.log(myTotal);

//Another example add all price in the array of objects::
// const shoppingCart = [
//     {
//         itemName: "Js Course",
//         price: 2999
//     },
//     {
//         itemName: "Python Course",
//         price: 999
//     },
//     {
//         itemName: "Blockchain Course",
//         price: 10999
//     },
//     {
//         itemName: "DataScience Course",
//         price: 12999
//     }
// ]
// const priceToPay = shoppingCart.reduce( (acc, item) => acc + item.price,0 )
// console.log(priceToPay);
