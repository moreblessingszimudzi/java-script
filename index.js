let name = "Moreblessings"; //string literal
//let declares a variable
//then name simply means the name of a variable
//then after 'we have a value in caughts
console.log(name);
//console.log is a tool im java script used to print text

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
let selectedColors = ["red", "blue", "black"];
console.log(selectedColors[2]);
