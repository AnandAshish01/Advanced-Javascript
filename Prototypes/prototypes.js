let computer = { cpu: 12}
let lenevo = {
    screen: "HD",
    __proto__: computer //Adding prototype::
}
let ashishTech = {}

// //This is empty becoz it is default property nd nobody is accessing or overriting it so node thinks it not important to show them:: 
// console.log(`Computer`, computer.__proto__);

// //When we are manually injecting, in a case of lenevo, it it is a custom property it important to show that::
// console.log(`lenevo`, lenevo.__proto__);

let genericCar = {tyres: 4}

let tesla = {
    driver: "AI"
}
//one way but beter way is given below ::
console.log(`tesla ` , tesla.tyres);

//Other way for injecting prototype(here injecting genericCar into tesla)::
Object.setPrototypeOf(tesla, genericCar)

//To get the protoype of tesla we have to use method getPrototypeOf()::
console.log(`tesla`, Object.getPrototypeOf(tesla));


//.hasOwnProperty() --> checks if the given property is objects own property or not and returns boolean::
const obj1 = {}
obj1.property1 = 344

console.log(obj1.hasOwnProperty('property1')); //true
console.log(obj1.hasOwnProperty('toString')); //false
console.log(obj1.hasOwnProperty('hasownProperty')); //false


