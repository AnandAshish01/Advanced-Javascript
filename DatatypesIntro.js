//Treat all js code as newer versions:
// "use strict"

//Its used in browser not in node js::
// alert("Hello !!")

//Datatypes:::
//1. Number:::(Range 2 to power 53/ Upto 16 digit):
let age = 2244444444444444;
console.log(`age is ${age}`);
console.log(typeof age); //--> Number

//2.bigInt:::(High precision number/After 16 digits)
let bigNumber = 98769879523721817n;
console.log(`bigNumber is ${bigNumber}`);
console.log(typeof bigNumber);//--> bigint

//3.String:::
let name = "Rahul"
console.log(`name is ${name}`);
console.log(typeof name); //--> String

//4.Boolean:::(True/False):
let isLoggedIn = true
console.log(`isLoggesIn is ${isLoggedIn}`);
console.log(typeof isLoggedIn); //--> boolean

//5.Null:::(Stndalone value/ Repersentation of empty value):
let temperature = null
console.log(`temperature is ${temperature}`);
console.log(typeof temperature); ////--> Object

//6.Undefined:::(variable decleared but not assigned any value):
let cityName;
console.log(`cityName is ${cityName}`);
console.log(typeof cityName); //Undefined

//7.Symbol:::(Its repersents a Unique value):
let sym = Symbol("Hello");
console.log(sym);
console.log(typeof sym); //--> symbol

//8.object:::(Stores value in key value pair):
let person = {
    name: "Ashish",
    age: 22
}
console.log(`person is ${person.name}`);
console.log(typeof person); //--> object


