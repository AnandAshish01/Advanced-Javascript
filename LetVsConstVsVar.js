// Variabe - A named memory loaction !! memory location jisko hum apne hisab kuch naam dete hain..

// VAR:: --> Reasons why var is not used!!

// var age =45; 
// //It will be globally available:

// if(true) {
//     console.log(age);
    
// }


// It is function scoped cant be used outside of function:::
// function solve() {
//     var age = 33;
//     console.log(age);  
// }
// solve();
// console.log(age);  

//Can be used anywhere inside the scope of a function since it is function scoped not blocked::
// function exampleFunc(){
//     if(true){
//         var x= 10
//         console.log(x);
//     }
//     console.log(x); // "x" yaha print nhi hona chaiye tha but var obey nhi karta scope so it gets printed here
    
// }
// exampleFunc()


//Redecleratation is possible its a problem in debugging ..
// var num = 34;
// console.log(num);

// var num = 645;
// console.log(num);


 
// LET : --> Block scoped Variable, cant be accessed outside block(box) -->advantageous than var!!

// Block ke andar declare kiye gaye variable block ke bahar access nahi hote hain !!
// { 
//     let a = 100;
// }

// console.log(a);

// Redeclaration is not allowed but updation is possible::
// let name = "Ashish"
// console.log(name);

// let name = "Anand"
// console.log(name);



// Const: --> Value cant be changed(redecleared or redefined) ,constant!! ||Block scoped:::
// const num = 99;
// console.log(num);

// num = 44
// console.log(num);

// const num = 88
// console.log(num);

//It must be inilatized cant leave only decleared !!
// const name;

//If object is defined with const then its properties can be changed !! || but it cant  be Reassigned :
// const person = {
//     name : "John",
//     age:24
// };

// //It is valid!!
// person.age = 30
// console.log(person);

// //But it cant be done ::
// person = {
//     name:"Albert",
//     age: 44
// }

