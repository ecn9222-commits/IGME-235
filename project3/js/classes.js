"use strict"

// Define the location class
// This class was created for a map display, which was added after peer reviews but
// removed due to time. I'm saving the code in case I want to add it in the future
/*class Location {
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
}*/

// Define the character class
// Used to move the character as the story progresses
class Character {
    constructor(characterElement) {
        // A reference to the image element which is the character
        this.characterElement = characterElement;
    }

    goToPosition(sectionID) {
        // Try to get the image area in section element whose's ID is given
        let section = document.querySelector(`section${sectionID} div.image_area`);
        // check that a section was found
        if (section != null) {
            // move the character to the given section
            section.appendChild(this.characterElement);
            // Resize to make fit new section
            this.characterElement.style.height = "100%";
        }
    }
}

// A class which defines the different settings/locations in the story
// and how they affect what is displayed
class Setting {
    constructor(settingSectionID, childSettingIDs) {
        // Store the overall section element for the setting
        this.settingSection = document.querySelector(settingSectionID);

        // Store subsequent (child) elements in the section:
        // Get an array of all inner sections
        this.innerSections = Array.from(document.querySelectorAll(`${settingSectionID} .inner_section`));


        // Store all child setting ID for this setting
        //      A "child setting ID" is the section ID of the settings which determine
        //      whether this setting can be completed. For example, the Fieldswood setting
        //      cannot be completed until the four shop settings it leads to have been completed
        if (Array.isArray(childSettingIDs)) this.childSettingIDs = childSettingIDs;
        else this.childSettingIDs = [childSettingIDs];
    }

    // getter to check whether all child settings have been completed
    get checkComplete() {
        let tracker = true;
        // Will return true if childSettingIDs has no elements because the loop will never run
        for (let childID of this.childSettingIDs) {
            let childSection = document.querySelector(`#${childID}`);
            if (childSection.dataset.complete == "false") {
                tracker = false;
                break;
            }
        }
        return tracker;
    }
}