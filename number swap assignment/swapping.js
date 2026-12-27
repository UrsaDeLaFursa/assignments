let digits = prompt("Please enter a number with at least 3 digits").split("");

for (i = 0; i < digits.length; i++) {
  if (i === 1) {
    let temp = digits[1];
    digits[1] = digits[2];
    digits[2] = temp;
  }
}
let result = digits.join("");
console.log(result);
