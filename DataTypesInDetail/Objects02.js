//Declearing object using constructor/Singleton::
// const tinderUser = new Object()
// console.log(tinderUser);

//Non Singleton object::
const tinderUser = {}

tinderUser.id = "123asdf"
tinderUser.name = "Ashish"
tinderUser.isLoggedIn = false

// console.log(tinderUser)

// //Object nesting --> object ke andar object:
const regularUser = {
    email: "some@gmail.com",
    fullname: {
        username: {
            userfullname: {
                firstname: "Ashish",
                lastname: "Anand"
            }
        }
    }

}
// //Accessing nested objects ::
// console.log(regularUser.fullname.username.userfullname);
// console.log(regularUser.fullname.username.userfullname.firstname);

//Combining two objects::
const obj1 = { 1: "obj1", 2: "obj2", 3: "obj3" }; //target
const obj2 = { 4: "obj4", 5: "obj5", 6: "obj6" }; //source
const obj3 = { 7: "obj7", 8: "obj8", 9: "obj9" }; //source

//It will create a problem of object inside an object::
// console.log(obj1, obj2);

//It will merge both of objects and assings it to the another object::
const obj4 = Object.assign({}, obj1, obj2, obj3);
// console.log(obj4);

//It Will also results same as above & it is used::
const spreadObj = { ...obj1, ...obj2, ...obj3 }
// console.log(spreadObj);

//We get values from database in thr form of array::
const users = [
    { id: 1,
      name: "Ashish" 
    },
    { id: 1,
      name: "Ashish" 
    },
    { id: 1,
      name: "Ashish" 
    },
    { id: 1,
      name: "Ashish" 
    },
]
//For accessing values::
console.log(users[1].name);

const instaUser = {}

instaUser.id = "progamer@1212"
instaUser.name = "zain"
instaUser.email = "iamxyz@gmail.com"
instaUser.isLoggedIn = true

// console.log(instaUser);

//To access Keys & values of the obejct we get an array -->::
// console.log(Object.keys(instaUser));
// console.log(Object.values(instaUser));

//entries() --> Gives the key value pair::
// console.log(Object.entries(instaUser));

//To check of any property availabe or not in an object::
console.log(instaUser.hasOwnProperty('isLoggedIn'));
console.log(instaUser.hasOwnProperty('userName'));
