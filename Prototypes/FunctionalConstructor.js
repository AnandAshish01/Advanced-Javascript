//constructor function : Is a special function is used to create objects using new , and set ups property and methods for the newly created object
function Person(name, age) {
    this.name = name
    this.age = age
}

function Car(make, model) {
    this.make = make
    this.model = model
}

let myCar = new Car("Tata", "Safari");
// console.log(myCar);

let myNewCar = new Car("BMW", "Sedan");
// console.log(myNewCar);

function Tea(type){
    this.type = type
    this.describe = function() {
        return `this is a cup of ${this.type}`;
    }
}

let lemonTea = new Tea("lemon tea")
// console.log(lemonTea.describe());

/* 
Another way:: constructor function using prototype
-> more better approach
*/

function Animal(species){
    this.species = species
}

//Prototypal chaining:_>the mechanism by which objects inherit properties and methods from other objects through a linked series of prototype objects.

Animal.prototype.sound = function() {
    return `${this.species} makes a sound`
}

let dog = new Animal("Dog");
// console.log(dog.sound());

let cat = new Animal("Cat");
// console.log(cat.sound());

//Error::--> It shows error where we wanna show:
/*
ChatGPT said:

Errors in constructor functions usually happen when you forget new, misuse return, or lose this context, causing unexpected behavior.
Using classes is safer since they enforce new and provide cleaner, less error-prone syntax.
 */
function Drink(name) {
    if(!new.target){
        throw new Error("Drink must be called with a new keyword");
    }

    this.name = name
}
let tea = new Drink("tea")
console.log(tea);

let coffee = new Drink("coffee")
console.log(coffee);

