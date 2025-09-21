const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "batman", "flash"]

// Pushes dc_heros to the last index of marvel_heros & Creates Array inside Array::
// marvel_heros.push(dc_heros)
// console.log(marvel_heros);

//Concatinate returns a new array not an array inside an array::
// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros);

//spread operator: --> spreades the arrays into individual elements and then forms a new array can give multiple arrays::
// const allNewHeros = [...marvel_heros, ...dc_heros]
// console.log(allNewHeros);

const anotherArray = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
// console.log(anotherArray[5][2][0]);//4

//flat(): converts all the subarrays inside an array to new single array::
// const flatArray = anotherArray.flat(Infinity)
// console.log(flatArray);

//Checks if the given value is array  or not::
// console.log(Array.isArray("Ashish"));

//from()::Converts the given value into array::
// console.log(Array.from("Ashish"));

//Intresting :Have to mention make array from keys or value otherwise empty array::
// console.log(Array.from({name: "Anand"}));

//of() :returns a new array from set of values:::
let score1 = 100
let score2 = 288
let score3 = 600
console.log(Array.of(score1, score2, score3));
