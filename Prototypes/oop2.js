/*
Encapsulation::
-->Restrict the direct access of the object data:
--> Wrapping up data into and methods into a  single unit ..
*/
class BankAccount{
    #balance = 0;

    deposit(amount){
        this.#balance =+ amount;
        return this.#balance;
    }
    getBalance(){
        return `$ ${this.#balance}`
    }
}
    let account = new BankAccount();
    // console.log(account.getBalance());
    
//Abstraction::->Hides unnecassaru details only show the useful daa to the user::

class CoffeeMachine {

    start(){
        //db connection
        //different logics working
        return `Starting the machine`;
    }

    brewCoffee(){
        //complex calculations::
        return `Brewing coffee`;
    }
    //Further level abstraction
    pressButton(){
        let messageOne = this.start()
        let messageTwo =this.brewCoffee()
        return `${messageOne} + ${messageTwo} }`
    }
}
let myMachine = new CoffeeMachine()
// console.log(myMachine.start());
// console.log(myMachine.brewCoffee());

//One more level iof abstraction::
// console.log(myMachine.pressButton());


//Polymorphism --> Having many forms ::
class Birds {
    fly(){
        return `Flying...`;
    }
}

class Penguin extends Birds {
    fly() {
        return `Penguin cant fly`;
    }
}

let bird = new Birds()
let penguin = new Penguin()
console.log(bird.fly());
console.log(penguin.fly());

