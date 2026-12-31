//example 1: sumArray, takes a set of numbers and adds them logs the sum
function sumArray(numbers) {
  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  return sum;
}
const groceryPrices = Array.of(10, 20, 30, 40);
const sumGroceries = sumArray(groceryPrices);

//example 2 variable scope test:demonstrates that the local variable doesnt work outside of the local function.

function variableScopeTest() {
  let localVar = "Local Variable";
  console.log(localVar); //logs local variable
}
//console.log(localVar); //commented out because this breaks the code because localVar cant be accessed externally

//example 3:outer function declares local var and defines its in a nested function.
function outerFunction(a, b) {
  let outerVar = "outer function:";
  function innerFunction() {
    console.log(outerVar); //logs "outer function:" by pulling from outerFunction from within innerFunction
    return a * b;
  }
  return innerFunction();
}

//example 4 demonstrate global vs local demonstrates that a local variable wont overide a global one
let demonstrate = [18, 16, 14];
function demonstrateGlobalVsLocal() {
  let demonstrate = [12, 10, 8];
  console.log(demonstrate); //logs local version of function
}

// Call Example 1 (pass in any array of numbers)
console.log("Example 1:", sumArray(groceryPrices)); //logs sum of groceries
console.log("Empty array:", sumArray([])); //logs empty array showing a result of 0

// Call Example 2
console.log("Example 2:");
console.log(variableScopeTest()); //calls the function but returns undefined because it is not accessible gloablly

// Call Example 3 and log the result
console.log(outerFunction(10, 4)); //tells the program to take the value of a=(10) and multiply that by b=(4).

// Call Example 4
console.log("Example 4:");
demonstrateGlobalVsLocal(); //logs function with the local values

console.log(demonstrate); //logs function with global values
