/* 
Sabhuku  Payslip
- owes the bank : R5000/month
- monthly payment: R20 000/month
- how much is sabhuku giving the bank each year 
- year: 12months

Maths
moneySabhukuGiveToBankPerYear = 5000 * 12 = bankPaymnentPerMonth * numberOfMonthsInYear
moneySabhukuLeftWithAfterDedcuctionsPerYear = 12(20000) - moneySabhukuGiveToBankPerYear
Returns money sabhuku gets per year before deductions = 20 000 * 12 =  sabhukumonthlySalary * numberOfMonthsInYear

 */
//Multiplication Function
function multiplication(var_1, var_2) {
  return var_1 * var_2;
}
//Addition Function
function addition(var_1, var_2) {
  return var_1 + var_2;
}
//Subtraction Function
function subtraction(var_1, var_2) {
  return var_1 - var_2;
}

let bankPaymnentPerMonth = 5000;
let sabhukumonthlySalary = 20000;
let numberOfMonthsInYear = 12;

// Returns money sabhuku give to bank every year
let moneySabhukuGiveToBankPerYear = multiplication(
  bankPaymnentPerMonth,
  numberOfMonthsInYear,
);
// Returns money sabhuku gets per month after deductions
let sabhukuMonthlySalaryAfterDeduction = subtraction(
  sabhukumonthlySalary,
  bankPaymnentPerMonth,
);

// Returns money sabhuku gets per year before deductions
let sabhukuYearlySalaryBD = multiplication(
  sabhukumonthlySalary,
  numberOfMonthsInYear,
);

// Returns money sabhuku gets per year after deductions
let sabhukuYearlySalaryAfterDeduction =
  sabhukuYearlySalaryBD - moneySabhukuGiveToBankPerYear;

// Payslip
console.log(`
    Company Payment: ${sabhukumonthlySalary}
    Bank Credit/month : ${bankPaymnentPerMonth}
    Bank Credit/year : ${moneySabhukuGiveToBankPerYear}

    Sabhuku Earnings/month(AD): ${sabhukuMonthlySalaryAfterDeduction}
    Sabhuku Earnings/year(AD): ${sabhukuYearlySalaryAfterDeduction}
    Sabhuku Earnings/year(WD):${sabhukuYearlySalaryBD} 

    
    `);

// 1. Declare the reusable function at the top level
function withdrawCash(amount) {
  console.log(`Processing... Dispensing $${amount} from the machine.`);
  return amount;
}

// 2. Set up the state variables
let balance = 500;
let requestedAmount = 300;
let transactionSelected = "Get Cash";

// 3. Control the flow with an if-else statement
if (transactionSelected === "Get Cash") {
  // Check if the user actually has enough money
  if (requestedAmount <= balance) {
    let collectedMoney = withdrawCash(requestedAmount);
    balance = balance - collectedMoney; // Update the balance
    console.log(`Transaction complete. Remaining balance: $${balance}`);
  } else {
    console.log("Insufficient funds!");
  }
} else {
  console.log("Please choose a valid option.");
}

// 1. Declare the reusable function at the top level
function withdrawCash(amount) {
  console.log(`Processing... Dispensing $${amount} from the machine.`);
  return amount;
}

let collectedMoney = withdrawCash(requestedAmount);
withdrawCash();
