"use strict"

// Assign character values after window load
window.onload = (e) => {
    // Create character object
    character = new Character(document.querySelector("#character"));
    // Set the onclick method of the img element at the start so that it will go to the Fieldswood
    // story section, and then will update its onclick to be empty after that
    character.characterElement.onclick = () => {
        character.goToPosition("#fieldswood");
        document.querySelector("#intro").scrollIntoView({ block: "center" });
        character.characterElement.onclick = null;
    }

    // Create all setting objects
    let settings = [];
    // creating each dynamically by filtering buttons in each section and pulling
    // their data
    let settingSections = Array.from(document.querySelectorAll("section.story_section"));
    for (let i = 0; i < settingSections.length; i++) {
        // Get IDs for all child setting sections
        let buttons = Array.from(settingSections[i].querySelectorAll(':scope button'));
        let childSectionIDs = [];
        for (let j = 0; j < buttons.length; j++) {
            if (buttons[j].dataset.travelType == "travel") {
                childSectionIDs.push(buttons[j].dataset.destination);
            }
        }

        // create Setting and push to array
        let newSetting = new Setting(`#${settingSections[i].id}`, childSectionIDs);
        settings.push(newSetting);
    }

    // Add a click event to all buttons - make behavior differ based on whether
    // the button is meant to travel to a child section or complete the current section
    let allButtons = Array.from(document.querySelectorAll("button"));
    for (let btn of allButtons) {
        btn.onclick = () => {
            // get next section
            let nextSection = document.querySelector(`section#${btn.dataset.destination}`);

            // actions done if a travel button
            if (btn.dataset.travelType == "travel" || btn.dataset.travelType == "both") {

                // Set the next inner section in the setting that isn't currently visible to visible
                setInnerVisible(nextSection);
            }

            // actions done if a complete button
            if (btn.dataset.travelType == "complete" || btn.dataset.travelType == "both") {
                // Set this setting to complete
                btn.parentElement.parentElement.parentElement.dataset.complete = "true";

                // Get the Setting corresponding to this section
                let sectionID = nextSection.id;
                let settingObject = undefined;
                for (let set of settings) {
                    if (set.settingSection.id == sectionID) {
                        settingObject = set;
                        break;
                    }
                }

                // If setting is complete, set the next hidden inner section of the nextSection to visible
                // and update dataset value
                if (settingObject.checkComplete) {
                    nextSection.dataset.complete = "true";
                    setInnerVisible(nextSection);
                }
            }

            // actions done for both
            nextSection.scrollIntoView({ block: "center" })
            character.goToPosition(`#${nextSection.id}`);

            btn.disabled = true;
        }
    }

}

let character;

// Change the next hidden inner_section of a section to being visible
function setInnerVisible(nextSection) {
    let innerSections = Array.from(nextSection.querySelectorAll(".inner_section"));
    for (let inner of innerSections) {
        if (inner.dataset.visible == "false") {
            inner.style.backgroundColor = "transparent";
            for (let childElement of inner.children) {
                childElement.style.visibility = "visible";
            }

            inner.dataset.visible = "true";
            break;
        }
    }
}