//String Declaration Way-1:
const name = "Ashish"
console.log(typeof name);//string
// const repoCount = 100

//String concatnation using"+":
// console.log(name + repoCount + " Value");

/*
In Modern days it can be done by using string interpolation
which will contain holders for variables and values
and it is more readable and efficient here backtics(``) is used.
 */
// console.log(`My name is ${name} and my repo count is ${repoCount} and it is a value`);

//String Declartion Way-2:-->Using javascript Object::
const gameName = new String('hitesh-hc')
console.log(gameName);
console.log(typeof gameName);//object

//String Properties::

//To access the keys::
// console.log(gameName[0]);

//To access the Prototype::-->gives object::
// console.log(gameName.__proto__);

//To access the Length of String::
// console.log(gameName.length);

//To Convert String to UpperCase::
// console.log(gameName.toUpperCase());

//To Find character at any particular index::
// console.log(gameName.charAt(3));

//To Find the position of any character::
// console.log(gameName.indexOf('t'));

/*
substring() --> We get  the part of the string(substring)
and last index is excluded  & It will not obey negative 
indexing and will start it from zero::
*/
// const newString = gameName.substring(0, 4)
//  console.log(newString);

/*
slice() --> We get  the part of the string(substring)
and last index is excluded and it also surpports negative indexing::
*/
// const anotherString = gameName.slice(-9, 4)
// console.log(anotherString);

/*
trim() -->Removes the exctra starting and ending spaces::
*/
// const newStringOne = "    Ashish     ";
// console.log(newStringOne);
// console.log(newStringOne.trim());

//replace() --> Replaces the elements with the one we want to::
// const url = "https://hitesh.com/hitesh%20choudhary";
// console.log(url.replace('%20', '-'));

// includes() --> checks whether any particular keyword is present in a string or not ::
// console.log(url.includes('ashish'));

/*
split() --> Splits the string into an array on the basis of the particular keyword::
*/
// const splitStr = new String('ashish-aa-dotcom');
// console.log(splitStr.split('-'));


