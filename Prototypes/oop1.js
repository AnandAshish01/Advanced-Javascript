// function Animal(type){
//     this.type  = type
// }

// //prototypal chaining::
// Animal.prototype.speak = function(){
//     return `${this.type} makes a sound`
// }

// //Another prototypal chaining:
// Array.prototype.ashish = function(){
//     return `Custom Method ${this}`;
// }

// let myArr = [1,2,3,4,5,7]
// console.log(myArr.ashish());

// let myNewArr = [1,2,3,"Ashish",87,7987, 875]
// console.log(myNewArr.ashish());


/* 
A class is a special syntax in JavaScript (introduced in ES6) 
to make object creation and inheritance easier and more readable.
*/
class Vehicle {

  constructor(make, model) {
    this.make = make;
    this.model = model;
  }

  start(){
    return `${this.model} belongs to the ${this.make}`;
  }
}

// let alto = new Vehicle("Suziki", "Model");
// console.log(alto.start());

//Inheritance:::--> properties and methods are inherited form the parent class::
class Car extends Vehicle{
    drive() {
        return `${this.make} : THis is an inheritance exapmple`
    }
}
//object
let myCar = new Car("Tata", "Harrier")
console.log(myCar.start());
console.log(myCar.drive());

//another object::
let vehicleOne = new Vehicle("Mercedes", "Benz");
console.log(vehicleOne.model);
console.log(vehicleOne.start());

