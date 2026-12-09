import { Application, Graphics } from "https://cdn.jsdelivr.net/npm/pixi.js@8.6.6/dist/pixi.mjs";

// TODO 7: Select all elements with class cargo into cargoCells (const).
const cargoCells = document.querySelectorAll(".cargo");
// TODO 7: Select #score into scoreDisplay and #restart into restartBtn (const).
const scoreDisplay = document.querySelector("#score");
const restartBtn = document.querySelector("#restart");

const weightDisplay = document.querySelector("#weight");
const message = document.querySelector("#message");
const launchBtn = document.querySelector("#launch");
const shipContainer = document.querySelector("#pixi-container");
const capacity = 10;
const startingWeight = 2;
// TODO 8: Declare score (let) with initial value 0, and cargo (let) as an empty array.
let score = 0;
let cargo = [];

let weight = startingWeight;
let gameOver = false;

const loadCargo = () => {
    const xhr = new XMLHttpRequest();
    restartBtn.disabled = true;
    message.classList.remove("overloaded", "launched");
    message.innerText = "Loading cargo data...";
    const xhrURL = "https://people.rit.edu/anwigm/235/practical/cargo.php";
    xhr.open("GET", xhrURL);
    xhr.onload = () => {
        if (xhr.status === 200) {
            // TODO 9: Read the response text into a variable, parse it and assign the array to cargo.
            let responseText = xhr.responseText;
            cargo = JSON.parse(responseText);

            startGame();
        } else {
            cargoLoadFailed("Could not load cargo data.");
        }
    };
    xhr.onerror = () => cargoLoadFailed("Network error loading cargo data.");
    xhr.ontimeout = () => cargoLoadFailed("Cargo request timed out.");
    xhr.timeout = 10000;
    xhr.send();
};

const cargoLoadFailed = (error) => {
    message.innerText = error + " Click Play Again to retry.";
    restartBtn.disabled = false;
};

// PixiJS setup (version 8)
// TODO 10: Create a Application named app and await its init method.
// Use width 370, height 140, background 0x222222, antialias true.
const app = new Application();
await app.init({ width: 370, height: 140, background: 0x222222, antialias: true });
// TODO 10: Append the application's canvas to shipContainer.
document.querySelector("#pixi-container").appendChild(app.canvas);

const ship = new Graphics();
// TODO 11: Draw a gray rectangle at (25,40), width 260, height 60.
const body = ship.rect(25, 40, 260, 60).fill('gray');
// Draw a gray triangular nose with vertices (285,40), (335,70), (285,100).
const nose = ship.poly([{ x: 285, y: 40 }, { x: 335, y: 70 }, { x: 285, y: 100 }], true);

ship.rect(10, 50, 15, 40).fill(0x777777);
app.stage.addChild(ship);
const compartments = new Graphics();
app.stage.addChild(compartments);

// Redraw the ten compartments to reflect the current weight.
const drawCargo = () => {
    compartments.clear();
    for (let i = 0; i < capacity; i++) {
        let color = 0x444444;
        if (i < weight) color = 0xddaa33;
        if (i < startingWeight) color = 0x6688bb;
        if (weight > capacity) color = 0xcc4444;
        compartments.rect(35 + i * 24, 50, 20, 40).fill(color);
    }
};

// Returns a random integer from min through max, inclusive.
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// TODO 12: Write an arrow function named remainingCapacity that accepts
// a weight argument and returns capacity minus that argument.
let remainingCapacity = (weight) => { return capacity - weight; }

const populateCargo = () => {
    cargoCells.forEach((cell, i) => {
        const item = cargo[i];
        cell.querySelector(".name").innerText = item.name;
        cell.querySelector(".range").innerText = `${item.minWeight}-${item.maxWeight} tons`;
        cell.querySelector(".value").innerText = `${item.value} credits`;
        cell.dataset.minWeight = item.minWeight;
        cell.dataset.maxWeight = item.maxWeight;
        // TODO 13: Store item.value in the cell's data-value attribute using dataset.
        cell.dataset.value = item.value;
    });
};

const updateDisplay = () => {
    weightDisplay.innerText = `Weight: ${weight}/${capacity}`;
    // TODO 14: Update scoreDisplay to show "Credits: " followed by score.
    document.querySelector("#score").innerHTML = `Credits: ${score}`;

    drawCargo();
};

const endGame = (overloaded) => {
    gameOver = true;
    cargoCells.forEach(cell => { cell.disabled = true; });
    launchBtn.disabled = true;
    restartBtn.disabled = false;
    message.classList.add(overloaded ? "overloaded" : "launched");
};

const handleCargo = (cell) => {
    if (gameOver) return;
    const min = Number(cell.dataset.minWeight);
    const max = Number(cell.dataset.maxWeight);
    // TODO 13: Read data-value from cell using dataset and convert it to a number named value.
    let value = new Number(cell.dataset.value);

    const actualWeight = randomInt(min, max);
    weight += actualWeight;
    if (weight > capacity) {
        score = 0;
        message.innerText = `Added ${actualWeight} tons. Overloaded! All credits lost.`;
        endGame(true);
    } else {
        score += value;
        message.innerText = `Added ${actualWeight} tons. ${remainingCapacity(weight)} tons remaining.`;
        if (weight === capacity) cargoCells.forEach(cell => { cell.disabled = true; });
    }
    updateDisplay();
};

const setupInput = () => {
    cargoCells.forEach(cell => {
        // TODO 15: Add a click event listener to cell using the arrow function below.
        cell.addEventListener('click', () => handleCargo(cell));
    });
    launchBtn.addEventListener("click", () => {
        if (gameOver) return;
        message.innerText = `Launch successful! Final score: ${score} credits.`;
        endGame(false);
    });
    restartBtn.addEventListener("click", () => {
        // TODO 16: Reset score to 0, weight to startingWeight and gameOver to false.
        score = 0;
        weight = startingWeight;
        gameOver = false;

        loadCargo();
    });
};

const resetGame = () => {
    cargoCells.forEach(cell => { cell.disabled = false; });
    launchBtn.disabled = false;
    restartBtn.disabled = true;
    message.classList.remove("overloaded", "launched");
    message.innerText = "Choose cargo to load.";
    updateDisplay();
};
const startGame = () => {
    populateCargo();
    resetGame();
};
setupInput();
loadCargo();