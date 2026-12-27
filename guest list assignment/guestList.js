let guestList = [];

for (let i = 0; i < 11; i++) {
  let guestName = prompt(
    "Please enter the name of a person you would like to invite to the dinner party:",
  );

  if (guestName !== null && guestName.trim() !== "") {
    guestList.push(guestName.trim());
  } else {
    i--;
  }
}

let replaceChoice = prompt(
  "You can only add a maximum of 10 people to your guest list. Would you like to replace someone on the list with the last person you entered? yes/no: ",
);

if (replaceChoice !== null) {
  let formattedChoice = replaceChoice.trim().toLowerCase();

  if (formattedChoice === "yes") {
    let personToReplace = prompt(
      "Please enter the name of the person you would like to replace",
    );

    if (personToReplace !== null) {
      let targetIndex = guestList.indexOf(personToReplace.trim());

      if (targetIndex !== -1 && targetIndex < 10) {
        guestList[targetIndex] = guestList.pop();
      } else {
        alert("That person is not on the list of the first 10 guests.");
        guestList.pop();
      }
    }
  } else if (formattedChoice === "no") {
    guestList.pop();
  }
}
document.write(guestList.join(", "));
console.log(guestList.join(", "));
