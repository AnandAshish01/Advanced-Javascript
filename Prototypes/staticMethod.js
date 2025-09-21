/*
static method-->> Cant bus used outise the class not even by the object also:
*/

class Calculator {
    static add(a, b) {
        return a + b;
    }
}

//Cant be used by creating a object
// let miniCalc = new Calculator()
// console.log(miniCalc.add(33,77));

//Accessed By using class only
console.log(Calculator.add(33, 77));
