const translator = new Map([
  ["hello", "hola"],
  ["goodbye", "adiós"],
  ["please", "por favor"],
  ["thank you", "gracias"],
  ["yes", "sí"],
  ["no", "no"],
  ["water", "agua"],
  ["food", "comida"],
  ["friend", "amigo"],
  ["dog", "perro"],
]);

const userInput = prompt(
  "What English word would you like to translate to Spanish?",
);

const word = userInput ? userInput.toLowerCase().trim() : "";

if (translator.has(word)) {
  const translation = translator.get(word);
  console.log(`The translation for "${word}" is "${translation}".`);
  alert(`The translation for "${word}" is "${translation}".`);
} else {
  console.log("Sorry, that word is not in the dictionary.");
  alert("Sorry, that word is not in the dictionary.");
}
