let name = "Moreblessings"; //string literal
//let declares a variable
//then name simply means the name of a variable
//then after 'we have a value in caughts
console.log(name);
//console.log is a tool in java script used to print text

let interestRate = 0.3; //number literal
interestRate = 1;
console.log(interestRate);
//if you dont want the variable to change you use const

//PRIMITIVES/ VALUE TYPES
//we have data types called primitive types for intance a string,number,boolean,null,undefined
let isAppproved = true; //boolean literal
let firstName = undefined; // undefined
let selectedColor = null; //null

//REFERENCE TYPES
//We have object,arrays and functions
//OBJECT
// //An object stores related information in one place.
//The information inside an object is called properties.
let person = {
  name: "Moreblessings",
  age: 30,
};

//Dot Notation
person.name = "john"; //used to change the value
person.job = "web developer";

//Bracket Notation
person["name"] = "Marry";
console.log(person);

//ARRAYS
//An array stores multiple values in one variable.
let selectedColors = ["red", "blue", "black", "sabhuku"];
console.log(selectedColors[2]); // to see postion/index of an item inside an array
console.log(selectedColors.length); // to see the length/number of items of an array
// ArrayName.methods
console.log(selectedColors.indexOf("black"));
console.log(selectedColors);
console.log(selectedColors.pop());
console.log(selectedColors);
selectedColors.push("mazingi");
console.log(selectedColors);

//FUNCTIONS
// A function is a set of statements grouped together to perform a task or calculate a value.
//Functions can take parameters (inputs) and usually return a value (output).

// Reusability: Instead of repeating code, you can define a function once and call it multiple times.
function greet(name) {
  return "Hello " + name;
}
//function tells js youre creating a function
//greet is the function's name
//name is a parameter or input
// A parameter is a variable that receives a value when the function is called.

console.log(greet("Moreblessings")); //ANSWER IS HELLO MOREBLESSINGS
// return sends a value back from the function.
// "Hello " + name joins two strings together.
function add(a, b) {
  return a + b;
}
// FINCTION WITH TWO PARAMETERS

console.log(add(5, 3));
// ANSWER IS 8
function introduce(name, age) {
  return "I am " + name + " and I am " + age + " years old";
}

console.log(introduce("Moreblessings", 17));
// I am Moreblessings and I am 17 years oldaf
function square(num) {
  return num * num;
}

console.log(square(8));
// ANSWER IS 64

// LOOPS
// A loop is used to repeat code again and again.

// FOR LOOP
for (let i = 1; i <= 5; i++) {
  console.log(i);
  f;
}
// let i=1  start at 1
// i <=5 stop at 5
// i++ increase by 1 each other

// WHILE LOOP
let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}

let fruits = ["orange", "mango", "mbambaira", "chibage"];

let k = 0;
while (k < 2) {
  console.log(fruits[k]);
  k++;
}
console.log(fruits);
