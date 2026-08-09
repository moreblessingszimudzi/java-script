// FUNCTIONS
//A function is a block of code that performs a specific task.
/*
SYNTAX
function	:Creates a function
Function name	:The name of the function
()	Parentheses :( hold parameters)
{}	Contains the code to run
Call	Running the function using its name followed by ()
*/
/*
function intro() {
  console.log("My name is Mazingi ");
  console.log("l am learning java script");
  console.log("It is nice");
}
intro(); //to run the code

function hello() {
  console.log("Hi!");
}

hello();
hello();

//PARAMETERS
// A parameter is like a placeholder variable inside a function.

/*function greet(name) {
  console.log("Hello " + name);
}
greet("Mazingi"); //Argument:the value you pass when calling the function
greet("Makura");
greet("Mafigu");

function multiply(a, b) {
  console.log(a * b);
}

multiply(4, 6);
let name = "sabhuku";
console.log("My name is" + name);
*/

//BRO CODE
/*function happyBirthday() {
  console.log("Happy birthday to you");
  console.log("Happy birthday to you");
  // console.log(`Happy birthday dear ${username}`);
  console.log("Happy birthday to you");
  // console.log(`Youe are ${age} years old `);
}
happyBirthday();
*/

function happyBirthday(username, age) {
  console.log("Happy birthday to you");
  console.log("Happy birthday to you");
  console.log(`Happy birthday dear ${username}`);
  console.log("Happy birthday to you");
  console.log(`You are ${age} years old `);
}
happyBirthday("Mazingi", 25);
happyBirthday("sabhuku,30");

//RETURN
//"Calculate this value and send it back to wherever the function was called."
function add(x, y) {
  return x + y;
}
console.log(add(2, 3));

function subract(x, y) {
  return x - y;
}
console.log(subract(2, 3));

function multiply(x, y) {
  return x * y;
}
console.log(multiply(2, 3));

/*function greet(name) {
  return "Hello " + name;
}
console.log(greet("Mazingi"));
*/
function isEven(number) {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(isEven(5));

//return number % 2 ===0? true:false

function isValidEmail(email) {
  if (email.includes("@") && email.includes(".")) {
    return true;
  } else {
    return false;
  }
}

console.log(isValidEmail("more@gmaill."));
console.log(isValidEmail("mazingi"));
// FUNCTION EXPRESSION
/*
const gret = function (name) {
  console.log("Hello " + name);
};
gret("Moreblessings");
*/

//ARROW FUNCTION
const gret = () => {
  console.log("Hello");
};
gret();

const addd = (c, d) => {
  return c + d;
};

console.log(addd(5, 3));

//CALLBACK FUNCTION

function greet(name) {
  console.log("Hello " + name);
}

function processUser(callback) {
  callback("Moreblessings");
}

processUser(greet);
//higher-order function
