// let crowd = ["adults", "children", "teenegers"];

// let id = 0;

// if (id == 1) {
//   console.log(crowd[0]);
// } else {
//   console.log(crowd[2]);
// }

// let isRaining = false;

// if (isRaining == true) {
//   console.log("Take the Sumbrella");
// } else {
//   console.log("Wear Sunglass");
// }

/*
  if(condition){
    // Code here runs ONLY if the condition is TRUE
  } else{
    // Code here runs ONLY if the condition is FALSE
    }

*/

/*
let isRed = false;
let isGreen = false;
let isBlue = false;
let isYellow = false;

if (isRed === true) {
  console.log("red");
}
//
else if (isGreen === true) {
  console.log("green");
}
//
else if (isBlue === true) {
  console.log("blue");
}
//
else if (isYellow === true) {
  console.log("Yellow");
}
//
else {
  console.log("Cream");
}
*/

/*
let green = false;
let red = true;

if (green === true) {
  console.log("Thank you for voting Munangagwa for presidence, Viva 2030");
}
//
else if (red === true) {
  console.log("Why did you not vote for Mnangagwa, we are coming for you");
 
}
//
else {
  console.log("You did not vote this year");
}
*/
/*
//Candidates Numbers
let presidentCandidate1 = false;
let presidentCandite2 = true;

//Candidate Names
let currentPresident = "Mugabe";
let competingPresident = "Chamisa";

//Voting Paper
let green = true; //green for him to be president
let red = false; //green for him to not be president

if (presidentCandidate1 === true) {
  if (green === false) {
    console.log(
      "Thank you for voting " + currentPresident + " to be president",
    );
  }
}
//
else if (presidentCandite2 === true) {
  if (green === true) {
    console.log(
      "Thank you for voting " + competingPresident + " to be president",
    );
  }
}
*/
/*
let lightsOn = "7pm";
let lightsOFF = "7am";

let nighTime = false;
let morningTime = true;

if (nighTime === true) {
  console.log("Lights Turn On at " + lightsOn);
}
//
else if (morningTime === true) {
  console.log("Turn Off lights at " + lightsOFF);
  /*
 Logic
  
}

let password = "1234";

if (password === "1234") {
  console.log("Access granted");
} else {
  console.log("Access denied");
}

let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn && isAdmin) {
  console.log("Welcome, Admin!");
} else {
  console.log("Access denied!");
}
let age = 20;
let hasID = true;

if (age >= 18 && hasID) {
  console.log("You may enter.");
} else {
  console.log("Entry denied.");
}
*/
/*
let age = 16;
let hasID = true;
// ||OR operator returns true if at least one condition is true.
if (age >= 18 || hasID) {
  console.log("You may enter.");
} else {
  console.log("Entry denied.");
}
  /*
//TRUTHY ,,,,FALSY
// switch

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

/*sfunction greet(name) {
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
let name = "Alice";
let age = 25;
let sentence = `My name is ${name} and I am ${age} years old.`;
console.log(sentence.at(4));
console.log(sentence.charAt(4));
console.log(sentence.charCodeAt());
console.log(sentence.codePointAt());
console.log(sentence.concat("l am a girl"));
console.log(sentence.endsWith("old."));
console.log(sentence.includes("mazingi"));
console.log(sentence.indexOf("M"));
console.log(sentence.isWellFormed("name")); //Checks if a string contains valid Unicode data
console.log(sentence.length);
console.log(sentence.localeCompare());
