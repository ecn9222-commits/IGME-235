"use strict"

// Define the character position class
// class CharacterPosition {
//     constructor(thisPositionDiv, nextPositionDiv) {
//         this.thisPositionDiv = thisPositionDiv;
//         this.nextPositionDiv = nextPositionDiv;
//     }

//     get thisPosition() {
//         return this.thisPositionDiv;
//     }

//     get nextPosition() {
//         return this.nextPositionDiv;
//     }
// }

// Define the character class
class Character {
    constructor(characterElement, currentPositionDiv, characterDivOrderArray = []) {
        // A reference to the image element which is the character
        this.characterElement = characterElement;
        // Get a reference to the div the img is currently in
        // Should be the first element in the div order array
        this.currentPositionDiv = currentPositionDiv;
        // a list of strings which are the ids of the story sections in the order the character
        // should appear in them
        this.characterDivOrderArray = characterDivOrderArray;
        // set a tracker for the current position index
        this.currentPositionIndex = 0;
    }

    goToNextPosition() {
        // console.log(character);
        // console.log(this.characterDivOrderArray.length);
        if (this.characterDivOrderArray.length != 0 
                && this.currentPositionIndex < this.characterDivOrderArray.length - 1) {
            this.currentPositionIndex++;
            this.currentPositionDiv = this.characterDivOrderArray[this.currentPositionIndex];
            // console.log(document.querySelector(`${this.currentPositionDiv} div.image_area`));
            document.querySelector(`${this.currentPositionDiv} div.image_area`).appendChild(this.characterElement);
            this.characterElement.style.height = "100%";
        }
    }
}


// Assign character values after window load
window.onload = (e) => {
    // Create array of position div names
    let characterDivOrder = ["#title", "#intro", "#first", "#second", "#third", "#fourth", "#fifth"];
    // Create character object
    character = new Character(document.querySelector("#character"), 
                                characterDivOrder[0], characterDivOrder);
    console.log(character);
    // Set the onclick method of the img element to the next method
    character.characterElement.onclick = () => { character.goToNextPosition(); }
}

let character;