//Stack(Primitive)::
let myYoutubeName = "ashishananddotcom"

let anotherName = myYoutubeName
anotherName = "coffeendcode"

console.log(myYoutubeName);
console.log(anotherName);

/*
Primitive datatypes we get a copy of variable not the direct reference/value
so if we make change in second variable it will not effect the vlaue of first variable
since it only got the copy not the actual data.
--->STACK MEMORY..
*/


//Heap(Non-Primitive)::
let userOne = {
    email: "user@gmail.com",
    upi: "user@ybl"
}

let userTwo = userOne

userTwo.email = "ashish@google.com"

console.log(userOne.email);
console.log(userTwo.email);



/*
In Non-Primitive We get reference/actual copy of data so if we make 
change in the second variable it will also effect the value of first variable:
--->HEAP MEMORY..
*/