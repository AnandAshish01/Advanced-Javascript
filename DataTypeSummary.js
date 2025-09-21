// PRIMITIVE :;
// 7 TYPES :String , Number, Boolean, null, Undefined, Symbol, BigInt!!!
// => Call by  value -- copy of data :::

// Number!!
const score = 100;
const scoreValue = 100.4;

// Boolean!!
const isLoggedIn = false;

// Null!!
const outsideTemp = null;

//Undefined!!
let userEmail;

//BigInt!!
const bigNum = 87696786786897987n;

// Symbol!!
const id = Symbol("123");
const anotherId = Symbol("123");

// Even Two Same values symbols are unique and not same:
console.log(id === anotherId);

// Reference(Non Primitive): ==> Reference in memory || direct acces to the value::
// Array, objects, Functions. --> Return type of all non primitive is object only::

//Array::
const heros = ["Shaktiman", "Naagraj", "Doga"];

// object:;
let myObj = {
  name: "Ashish",
  age: 22,
};

//Function::
const myFunc = function () {
  console.log("Hello World");
};
myFunc();

console.log(typeof bigNum);
console.log(typeof outsideTemp);
console.log(typeof myFunc); //Function
console.log(typeof id);
console.log(typeof myObj);
console.log(typeof heros);

// Return type of variables in JavaScript:
// 1) Primitive Datatypes
//        Number => number
//        String  => string
//        Boolean  => boolean
//        null  => object
//        undefined  =>  undefined
//        Symbol  =>  symbol
//        BigInt  =>  bigint

// 2) Non-primitive Datatypes
//        Arrays  =>  object
//        Function  =>  function -- Its called object function!!
//        Object  =>  object
