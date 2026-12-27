let word = prompt("Please enter a word to check if it is a palindrome");

if (word != null && word.trim() !== "") {
  let ogWord = word.toLowerCase();
  let reverseWord = "";
  let index = ogWord.length - 1;

  while (index >= 0) {
    reverseWord += ogWord[index];
    index--;
  }
  if (ogWord === reverseWord) {
    console.log(`${word} is a palindrome`);
    alert(`${word} is a palindrome`);
  } else {
    console.log(`${word} is Not a palindrome`);
    alert(`${word} is not a palindrome`);
  }
} else {
  console.log("No word was entered.");
  alert(`No word was entered`);
}
