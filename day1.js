/* Variable: containers/placeholders for a value you will give them
 
  let variableName;  //Variable declaration
  let variableName = value; //Variable assinment

  let or const
*/

let classMatesNames = ["Freddy", "Moreb", "Tsungai", "Mafigo", "Eria"];
let name = "Sabhuku";
name = "Freddy";

for (let index = 0; index <= 3; index++) {
  console.log("My name is " + classMatesNames[index]);
}
name = "Kong"; //string
name = "this is a string it can be letters, words, or sentences "; //string
name = "K"; //string
console.log(name);
let greeting = "Hello, world!"; //string
console.log(greeting);
let age = 25; //number
let pi = 3.14; //number
console.log(pi + age);
let massiveNumber = 9007199254740991n; //number
console.log(massiveNumber);

let isCoding = true; //boolean
let student = "Sabhuku"; //string

if (isCoding == false) {
  console.log(student + " spends 2hrs coding today");
} else {
  console.log(student + " is sleeping");
}

let currentJob; //undefined
console.log(currentJob);

/* DATA TYPES  let VariableName =  value/datatype
PRIMITIVE & OBJECTS/Non-premitive Data type */

/* PRIMITIVES: 
- represent single, simple values.
- immutable: value cannot be edited or changed after it is made

Examples
1. String: "A string can be letters, words, or sentences"
let greeting = "Hello Gudo";'

2.  Number (All Numbers): 
let age = 25;let pi = 3.14;

3. BigInt (Large Integers)..just add n at the end of your number
let massiveNumber = 9007199254740991n;

4. Boolean (Logical State)
- Can only hold one of two values: true or false.
let isCoding =  true

5. Undefined (Unassigned)
let currentJob;

6. Null (Deliberate Nothing)
let searchResult = null;

7. Symbol (Unique IDs)  ... RESEARCH
let uniqueID = Symbol("id");
*/

/*  OBJECTS/Non-premitive Data type
- Objects are collections of key-value pairs stored together
-  They are mutable, meaning you can add, change, or remove items inside them without rewriting the whole structure in memory.

*/
let user = {
  name: "Sabhukue",
  age: 30,
};

/*
⚠️ Important Note: 
- Arrays and Functions are not separate data types! Under the hood, 
- Arrays and Functions are just special types of Objects.
- An Array is an object optimized for holding a sequential list of data: let list = [1, 2, 3];
- A Function is an object that contains a block of code you can execute: function sayHi() {}
*/

console.log(typeof "Hello"); // Prints: "string"
console.log(typeof 42); // Prints: "number"
console.log(typeof true); // Prints: "boolean"
console.log(typeof {}); // Prints: "object"
console.log(typeof []); // Prints: "object" (Because arrays are objects!)

//Operators
/* 1. Arithmetic Operators (Math)
These operators take numerical values and perform standard mathematics.

+ (Addition): Adds two numbers. It also links (concatenates) text strings together. 1 + 1
- (Subtraction): Subtracts the right number from the left number. 1 - 1
* (Multiplication): Multiplies two numbers. 1 * 1
/ (Division): Divides the left number by the right number. 1/1
% (Remainder / Modulo): Divides the left number by the right number  1%1
  and returns whatever is left over (e.g., 9 % 2 leaves a remainder of 1).
** (Exponentiation): Raises the first number to the power of the second number (e.g., 3 ** 2 is 9).
*/

/* 2. Assignment Operators (Storing Values)
 These operators assign or update the value stored inside a variable container.

 = (Basic Assignment): Assigns the value on the right to the variable on the left (e.g., let x = 10;).
 += (Addition Assignment): Adds a value to a variable and saves the new total (e.g., x += 5 is a shortcut for x = x + 5).
 -= (Subtraction Assignment): Subtracts a value and saves the new total.*(e.g., x -= 5 is a shortcut for x = x - 5).
 *= (Multiplication Assignment): Multiplies a variable and saves the new total.(e.g., x *= 5 is a shortcut for x = x * 5).
 /= (Division Assignment): Divides a variable and saves the new total.(e.g., x /= 5 is a shortcut for x = x / 5).

*/

/*3. Comparison Operators (True or False)
These operators compare two values and return a Boolean value: either true or false. 
They are crucial for making decisions in your code

== (Loose Equality): Checks if two values are equal, but ignores their data type. 
For example, "5" == 5 is true because it converts the text to a number before checking.

=== (Strict Equality): Checks if two values are equal and have the exact same data type. 
For example, "5" === 5 is false because a string is not a number. Always use === to prevent bugs.

!= (Loose Inequality): Checks if two values are not equal, ignoring type.

!== (Strict Inequality): Checks if two values are not equal, strictly checking type.

> (Greater Than)  or  < (Less Than): Checks if the left side is bigger or smaller than the right side.

>= (Greater Than or Equal) .

<= (Less Than or Equal): Checks if the left side is bigger/smaller or exactly equal to the right side.

*/

/* 4. Logical Operators (Combining Decisions)
These operators combine multiple comparison checks together to make a final decision.

&& (Logical AND): Returns true only if both sides are true (e.g., 5 > 3 && 2 < 4 is true).

|| (Logical OR): Returns true if at least one side is true (e.g., 5 > 10 || 2 < 4 is true).

! (Logical NOT): Flips a Boolean value to its opposite. It turns true into false, and false into true (e.g., !(5 > 3) becomes false).

*/

let x = 2;
let y = 4;
let z = 3;

if (!(x > y)) {
  console.log("This is correct");
} else {
  console.log("This is wrong");
}

/* 5. Increment and Decrement Operators
These are quick shortcuts used to change a number variable by exactly one.

++ (Increment): Adds 1 to the variable (e.g., count++).

-- (Decrement): Subtracts 1 from the variable (e.g., count--).

*/

let n = 0;
// n = n + 1;  increment
n++;
console.log(n);
n++;
console.log(n);
n++;
console.log(n);
n++;
console.log(n);

// n = n - 1; decrement
n--;
console.log(n);
n--;
console.log(n);
n--;
console.log(n);
n--;
console.log(n);
n--;
console.log(n);
n--;
console.log(n);
n--;
console.log(n);

/* 6. Special Modern Operators

JavaScript includes a few specialized operators that make writing code much cleaner.

? : (Ternary Operator): The only operator that takes three operands.
 It is a one-line shortcut for an if-else statement.

Syntax: condition ? value_if_true : value_if_false



*/

let s = 20;
let g = 100;

if (s > g) {
  console.log("This is correct");
} else {
  console.log("This is wrong");
}

//Ternary Operator

g > s ? console.log("Chokwadi") : console.log("manyepo");

let ages = 17;
let access = ages >= 18 ? "Allowed" : "Denied";
// let access = "Denied";
// let access = "Allowed";

console.log(access);

/* ?? (Nullish Coalescing)
Returns the right-hand value only if the left-hand value is
completely missing (null or undefined). It provides a safe fallback default value.

Example: let userNickname = inputName ?? "Guest";

*/
let inputName = "Moreblessings";
let userNickName = inputName ?? "there";
console.log(userNickName);

/*
  Hi, there

  we are seling......

*/

/*?. (Optional Chaining): Allows you to safely read properties 
deep inside an object without causing a crash if an intermediate property is missing


*/

/*
  🔍 Operator Precedence (The Rule Book)Just like in school
   maths where multiplication happens before addition (BODMAS / PEMDAS), 
   JavaScript has a strict order for which operators run first.
   For example, in let result = 5 + 3 * 2;, 
   JavaScript multiplies 3 * 2 first to get 6, and
    then adds 5 to make 11. If you want addition to happen first,
     you must use parentheses: (5 + 3) * 2 equals 16.
     Would you like to practice using these operators?
      I can set up a short, interactive multiple-choice quiz right
       here to test your understanding of how they work,
        or we can look at some code examples together!
*/
