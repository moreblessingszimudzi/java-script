// global variable, it is declared outside a function
let theAdder = 20; // US Dorra
// 1. Declare the reusable function at the top level
function withdrawCash(amount) {
  let theMultiplier = 2; // local variable, it is declared inside a function, can only work inside the function/ never outside:Ziggy
  console.log(
    `Processing... Dispensing $${amount * theMultiplier + theAdder} from the machine.`,
  );
  return amount;
}

// 2. Set up the state variables
let collectedMoney = withdrawCash(500);
console.log(theAdder);
// console.log(theMultiplier);

function myDog(name, age) {
  return `My dog name is ${name} 
He is ${age} years old
 `;
}
console.log(myDog("Kong", 10));

const myDogs = (thename, theage) => {
  return `My baboon name is ${thename} is 
He is ${theage} years old `;
};
console.log(myDogs("King", 24));
