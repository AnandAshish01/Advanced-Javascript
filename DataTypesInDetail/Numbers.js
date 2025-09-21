// //Declaration of number Way-1:
// const score = 200
// console.log(score)
// console.log(typeof score) // number

// //Declaration of number Way-2:
const balance = new Number(100)
// console.log(balance)
// console.log(typeof balance) // object

// //Converts number to String::-->Gives an additional properties because of string & we can use String Properties:;:
// console.log(balance.toString());
// console.log(balance.toString().length);

//toFixed()--> Fix a number to given decimal places:;
// console.log(balance.toFixed(2));

// //toPrecision() -->Precises the value based on the given input(upto that digit only)::
// const num = 234.8504
// console.log(num.toPrecision(1));

// //toLocaleString()-->It changes the large digit number to comma separated make it readible default is Us Standard::
// const hundreds = 100000000
// console.log(hundreds.toLocaleString());
// // //Indian Standard:
// console.log(hundreds.toLocaleString('en-IN'));


//*******************************Maths Library**************:::::
// console.log(Math);

//Gives absolute/Positive value of a number::
// console.log(Math.abs(-4));

//Rounds off the value to the nearest integer ::
// console.log(Math.round(55.8));

//Rounds off the value to the nearest maximum integer ::
// console.log(Math.ceil(48.3));

//Rounds off the value to the nearest minimum integer ::
// console.log(Math.floor(99.9));

//Gives the minimum value in the Array::
// console.log(Math.min(3, 6, 2, 0, 1, 3));

//Gives the maximum value in the Array::
// console.log(Math.max(3, 6, 2, 0, 1, 3));

//Gives random value b/w 0 & 1:::
// console.log(Math.random());

// //Will Give Minimum Value 1::
// console.log((Math.random() * 10) + 1);

// //Will Give Minimum Value 1 but without decimal::
// console.log(Math.floor(Math.random() * 10) + 1);

// /*
// When we want value in any certain range
// Here value is between 10 to 20::
// */

// const min = 10
// const max = 20

// console.log(Math.floor(Math.random() * (max - min + 1)) + min);
