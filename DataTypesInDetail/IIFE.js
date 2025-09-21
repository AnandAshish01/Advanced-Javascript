// IIFE --> Immidiatedly invoked function Expression::
// It is a function that is defined and called at the same time.
// It is used to create a scope for the variables and functions.
// It is used to prevent the global scope from being polluted with variables and functions.

//Named IIFE::
(function giveMsg(){
    console.log("Database Connected!");
})();

//^^Here semicolon is required to stop the execution of the above function::

//Arrow Function with IIFE || UNnamed IIFE::
( () => {
    console.log("Database Connected Two !");
})();

//Passing parameter and argument:::
( (name) => {
    console.log(`DB Connected Two ${name}`);
})('Ashish');