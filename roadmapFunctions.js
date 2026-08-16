//PARAMETERS and ARGUMENTS

// 'name' is a PARAMETER (a placeholder)
function greet(name) {
  console.log("Hello " + name);
}

// "Alice" is the ARGUMENT (the actual value)
greet("Alice");

//pass by value
//When you pass a primitive data type (like a number, string, or boolean) into a function, the system copies it.
let age = 17;

function changeAge(x) {
  x = 20;
}

changeAge(age);

console.log(age);
//JavaScript gave the function a copy of the value stored in age.

//OBJECTS AND REFERENCES
//f you change them inside a function, the original object outside the function also changes.
//when you pass an object into a function, the function gets a reference to the original object — not a copy.
let player = { name: "Alex", score: 10 };

function upgradePlayer(localPlayer) {
  localPlayer.score = 20; // Modifies the original object!
}

upgradePlayer(player);
console.log(player.score); // Prints 20!

//REST PARAMETERS ...
// let a function collect multiple arguments into one array.
function showNumbers(...nums) {
  console.log(nums);
}
showNumbers(1, 2, 3, 4, 5);

function greet(greetings, ...names) {
  console.log(greetings + names.join(""));
} //question
greet("Hello  ", "Alex ", "Mazingi ", "Sam");

//SPREAD SYNTAX
//unpack things

let numbers = [10, 20, 30];

console.log(...numbers);

let arr1 = [1, 2];
let arr2 = [3, 4];
let combined = [...arr1, ...arr2];

console.log(combined); // [1, 2, 3, 4]

let playerr = { name: "Alexx", score: 10 };
let upgraded = { ...playerr, score: 20 };

console.log(upgraded); // { name: "Alex", score: 20 }

//PHASE 2
//Execution Context
//Think of this as the environment where your code runs.

//CALL STACK
function first() {
  second();
  console.log("First done");
}

function second() {
  console.log("Second done");
}

first();
//eg 2
function one() {
  two();
  console.log("Mazingi");
}

function two() {
  console.log("Hello");
}

one();

//SCOPE
//determines where you are allowed to use your variables
//determines where you are allowed to use your variables
//TYPES OF SCOPES ARE GLOBAL,LOCAL AND BLOCK
function greet() {
  let message = "Hello"; //FUNCTION SCOPE
  console.log(message);
}
greet();
outer();
//Lexical Environment
//functions remember the environment where they were created.
//Even if you call them somewhere else, they still know their original surroundings
function outer() {
  let name = "Tshwane";
  function inner() {
    console.log(name); // inner remembers outer’s variable
  }
  inner();
}
outer();

//HOISTING
//moving declarations to the top of the current scope before the code runs.

numberss();
function numberss() {
  console.log(1, 2, 3, 4);
}

//FUNCTIONAL JS
//Functions Are First-Class Values
//can be stored as a variable
const greett = function () {
  console.log("Hello");
};

//can also put a function inside an array
const functions = [
  function () {
    console.log("Hello");
  },
];

//CALLBACK FUNCTIONS
//function passed into another function.
