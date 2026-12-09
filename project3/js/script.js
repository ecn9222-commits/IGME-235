"use strict"

// Define the location class
class Location {
    constructor(name = "", xPercentage = "50%", yPercentage = "50%", unlockNext = [], stateImages) {
        // The name of the location
        this.name = name;
        // The percentage of the map width the location is from the left side of map
        this.xPercentage = xPercentage;
        // The percentage of the map height the location is from the top side of map
        this.yPercentage = yPercentage;
        // A array of location names to unlock when this location is completed
        this.unlockNext = unlockNext;
        // An array of possible state images for the location
        // The first one will be automatically created when the element is created
        this.stateImages = stateImages;
        // Track the current state image index
        this.stateIndex = 0;
    }

    // Add a location marker to the map based on the location's values
    //  - param is the div element containing all the map components
    createMarker(mapDiv) {
        let newMarker = document.createElement('img');
        newMarker.id = `marker_${this.name}`;

        // add into page
        mapDiv.appendChild(newMarker);

        newMarker = document.querySelector(`#marker_${this.name}`);
        console.log(newMarker);

        // Add styling
        newMarker.style.width = "5%";
        newMarker.style.aspectRatio = "1 / 1";
        newMarker.style.position = "absolute";
        newMarker.style.top = this.yPercentage;
        newMarker.style.left = this.xPercentage;
        newMarker.src = this.stateImages[this.stateIndex];
        newMarker.style.border = "2px solid black";

        // Add method for what to do when marker is clicked
        newMarker.addEventListener('click', () => {
            console.log("clicked");
        });
    }
}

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

    // Create a add test marker
    let stateImages = ["media/lockSketch.png", "media/lockOpenSketch.png", "media/starCompleteSketch.png"];
    let markerTest = new Location("test", "4.5%", "18%", [], stateImages);
    markerTest.createMarker(document.querySelector("#map_components"));
}

let character;