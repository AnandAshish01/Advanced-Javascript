//This keyword refers to the current context ::
const user = {
    username: "Ashish",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to our Website!`);
        console.log(this); //Yaha iska current context object hai to usko refer karega::
        
    }
}
// user.welcomeMessage();
// user.username = "Anand"
// user.welcomeMessage()

//Node environment ke andar this empty object ko refer karega::
// console.log(this);

//Regular Function ke andar this global object ko refer karta hai vo func me current context ka reference nahi deta::
function anotherMsg(){
    let myName = "Samir"
    console.log(this.myName);//undefined
    console.log(this);
}
anotherMsg()