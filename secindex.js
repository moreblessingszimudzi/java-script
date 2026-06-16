let fruits = ["orange", "mango", "mbambaira", "chibage"];

console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);

//Loops

let index = 0; //decleration of a variable
// 0, 1, 2, 3
while (index <= 3) {
  //condition
  console.log(fruits[index]);
  //index++; // 1 + 1.. 1 + 1 =//increment
  ++index;
  //   index = index + 1;
}

/* while loops

while(condition){
  instructions 
}
*/

for (let index = 0; index <= 3; index++) {
  console.log(fruits[index]);
}
/*
for (variable-declaration; condition; increment++) {
  Logic for the for loop to run over
}

x = x  + 1
x+= 1
x++
 */
console.log("My name is Sabhuku");

let person = {
  name: "Sabhuku",
  street: "Pretoria Street",
  location: {
    city: "Pretoria",
    hood: "Hanna Montana",
  },
};
console.log(person);
console.log(person.name);
console.log(person.street);
console.log(person.location.city);
console.log(person.location.hood);
