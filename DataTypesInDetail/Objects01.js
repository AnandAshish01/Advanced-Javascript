/*
Objects can be decleared in two ways ::

1.singleton: only one object is created using constructor and
it is used throughout the program and can have a single instance only:
//object.create
2.object literals: objects can be created using object literals and
can have multiple instances.:
*/

//Symbol ::
const mySym = Symbol("Key1")

//Object literals::
const JsUser =  {
    name: "Ashish",
    "full Name": "Ashish Anand",
    age: 22,
    [mySym]: "myKey1",
    Email: "ashish@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday", "Wednesday"]
}
//Accessing objects way-1::
// console.log(JsUser.Email);

/*Accessing objects way-2::
string keys cant be accessed using "." operator::
we can use bracket notation to access string keys::*/
// console.log(JsUser.full Name); //Creates problem

// console.log(JsUser["full Name"]);

// console.log(JsUser["Email"]);

//Accessing a symbol::
// console.log(JsUser[mySym]);

//-->Updating/overriting value ::
JsUser.Email = "itzanandashish@gmail.com"
// console.log(JsUser["Email"]);

//To avoid object updation/change we freeze the object::
// Object.freeze(JsUser)

//Now Update the object any value it will not get updated:
JsUser.Email = "anand@microsoft.com"
// console.log(JsUser);

//To add a function to an object::
JsUser.greetings = function(){
    console.log("Hello Js User");
}

JsUser.greetingsTwo = function(){
    console.log(`Hello Js user, ${this.name}`);
}
// console.log(JsUser.greetings());
// console.log(JsUser.greetingsTwo());


