//Variables
let cities = ["Harare", "Pretoria", "Bulawayo", "Masvingo", "Mutare"];

console.log(cities); //print out the text

//variable declaration,variable name and value
//for( start ; condition ;increment)

for (let index = 0; index <= 3; index++) {
  console.log("My city is " + cities[index]);
}

for (let index = 0; index < cities.length; index++) {
  console.log("My city is " + cities[index]);
}

//for (let index = 0; index < cities.length; index++)

let name = "MOREBLESSINGS"; //string
console.log(name);
console.log(name.length);
let age = 30; // number
let isStudent = true; // boolean
console.log(age + isStudent);

let currentJob; //undefined means not given a value yet
console.log(currentJob);

let score = null; // null=intentionally empty
console.log(score);

// OBJECTS

let user = {
  name: "Mazingi",
  address: "Pretoria",
  age: 28,
  occupation: "software developer",
};
console.log(user);

//operators
let x = 5;
let y = 6;
let z = 7;

if (z > y) {
  console.log("This is correct");
} else {
  console.log("This is wrong");
}
//example 2

let age = 18;

if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
let a = 10;
let b = 10;
//strict equality
console.log(a === b);
//loose equality
console.log(10 == "10");
//loose inequality
let x = 5;
let y = 5;
//logical not
if (!(x !== y)) {
  console.log("Equal");
} else {
  console.log("Not Equal");
}
//strict equality
let x = "5";

if (x === 5) {
  console.log("A");
} else {
  console.log("B");
}
//x is a string ,,,=== checks if the value is equal and use same data types so its false ,java script will run console .log B

//LOGICAL OPERATORS
let age = 20;
let hasID = false;

if (age >= 18 && hasID) {
  console.log("Enter");
} else {
  console.log("Denied");
}

// 20 >= 18 its true
//hasID is false
// && returns true when bothe sides are true
// true && false then this false which means js will run Denied

let age = 20;
let hasID = true;

if (age >= 18 && hasID) {
  console.log("Enter");
} else {
  console.log("Denied");
}

// true && true so js will run enter

// ||
let hasTicket = false;
let isVIP = true;

if (hasTicket || isVIP) {
  console.log("Enter");
} else {
  console.log("Denied");
}
//false || true and || returns true when at least one side is correct so the answer is true which means js will run enter

let hasTicket = false;
let isVIP = false;

if (hasTicket || isVIP) {
  console.log("Enter");
} else {
  console.log("Denied");
}

//hasTicket || isVIP ,false || false ,so js will run denied

let age = 20;
let hasID = false;

if (age >= 18 || hasID) {
  console.log("Enter");
} else {
  console.log("Denied");
}

//20 > = 18 || false , true || false and on this case js will run enter because || returns true is at least one side is correct

let sabhukuAge = 20;
console.log(typeof 20); // gives us a number
