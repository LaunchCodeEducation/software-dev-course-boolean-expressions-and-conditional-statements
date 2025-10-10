const readline = require('readline-sync');

// Inventory
const hasTorch = true;
const hasMap = false;
const hasSword = true;
const hasCompass = false;

console.log("You wake up at the edge of a dense forest. In front of you are two paths: one leads to the mountains, the other to a mysterious village.");

const firstChoice = readline.question("Do you go to the 'mountains' or the 'village'? ");

if (firstChoice === "mountains") {
  if (hasTorch) {
    console.log("You safely navigate the dark and narrow mountain paths.");
    const mountainChoice = readline.question("You find a cave. Do you want to 'enter' or 'pass' by it? ");
    
    if (mountainChoice === "enter") {
      if (hasSword) {
        console.log("Inside the cave, a wild beast attacks! You fight bravely with your sword and survive.");
      } else {
        console.log("You are attacked by a beast and have no weapon to defend yourself. Game over.");
      }
    } else {
      console.log("You pass the cave and eventually find a beautiful mountain lake.");
    }

  } else {
    console.log("It's too dark to proceed into the mountains. You turn back.");
  }

} else if (firstChoice === "village") {
  if (hasMap || hasCompass) {
    console.log("Using your navigation tools, you find your way to the village.");
    const villageChoice = readline.question("In the village, do you visit the 'market' or the 'tavern'? ");
    
    if (villageChoice === "market") {
      console.log("You find a mysterious merchant selling magical items.");
    } else if (villageChoice === "tavern") {
      console.log("You hear rumors of treasure hidden deep in the forest.");
    } else {
      console.log("You wander around aimlessly and miss out on interesting encounters.");
    }

  } else {
    console.log("You get lost in the woods trying to reach the village. Try again!");
  }

} else {
  console.log("Unable to decide, you sit down and the adventure passes you by.");
}
