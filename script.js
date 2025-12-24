const addPlayerBtn = document.getElementById("addPlayerBtn");
const removePlayerBtn = document.getElementById("removePlayerBtn");
const playersContainer = document.getElementById("playersContainer");

const cardName = document.getElementById("name");
const cardWord = document.getElementById("word");
const cardTap = document.getElementById("tap");

const start = document.getElementById("start");

const gameContainer = document.getElementById("gameContainer");
const nextCard = document.getElementById("next");
const reset = document.getElementById("reset");

const categoryType = document.getElementById("category");

let playerCount = 0;
let cardCount = 1;

nextCard.style.visibility = "hidden";
reset.style.visibility = "hidden";
gameContainer.style.visibility = "hidden";

let imposter = 0;
let gameWord = "";

var gameActive = false;

let wordBank = [];

async function chooseCategory(category) {
    wordBank = [];

    const files = {
        everyday: "everydayObjects.JSON",
        famous: "famousPeople.JSON",
        food: "foodAndDrink.JSON"
    };

    const file = files[category];

    try { // try to load json file into usable word bank
        const res = await fetch(file);
        wordBank = await res.json();
        console.log("loaded json files");
    } catch (err) {
        console.error(err); // catch error
    }
    chooseImposter();
    generateCards();
}

function chooseImposter() {
    imposter = Math.floor(Math.random() * playerCount) + 1; // select imposter
    gameWord = wordBank[Math.floor(Math.random() * wordBank.length)]; // select word
}

function generateCards() {
    if (cardCount <= playerCount) {
        if (cardCount == playerCount) {
            nextCard.textContent = "Start Game";
        }
        cardName.textContent = document.getElementById(`playerInput${cardCount}`).value;
        if (cardCount == imposter) {
            cardWord.textContent = `You are an Imposter! Hint: ${gameWord.hint}`; // hint for imposter
        } else {
            cardWord.textContent = `${gameWord.word}`; // generate word
        }
        cardWord.style.opacity = 0;
        cardTap.textContent = "Tap to reveal!";
    } else {
        // game has started
        nextCard.textContent = "Play Again";
        cardTap.textContent = "Tap to reveal Imposter!";
        cardWord.textContent = `${document.getElementById(`playerInput${imposter}`).value} was the Imposter!`;
        changeName = {
            everyday: "Everyday Objects",
            famous: "Famous People",
            food: "Food & Drink"
        };
        cardName.textContent = `Category: ${changeName[categoryType.value]}`; // shows current playing category
    }
}

// add player
addPlayerBtn.addEventListener("click", () => {
    playerCount++;

    // Create player section
    const playerDiv = document.createElement("div");
    playerDiv.className = "player";
    playerDiv.id = `player${playerCount}`;

    // Create input
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = `Player ${playerCount}`;
    nameInput.id = `playerInput${playerCount}`;

    // Assemble
    playerDiv.appendChild(nameInput);
    playersContainer.appendChild(playerDiv);
});

// remove player
removePlayerBtn.addEventListener("click", () => {
    if (playerCount > 1) {
        playerDiv = document.getElementById(`player${playerCount}`);
        playerDiv.remove();
        playerCount--;
    }
});

// start game
start.addEventListener("click", () => {
    addPlayerBtn.remove();
    removePlayerBtn.remove();
    start.remove();
    document.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });
    document.getElementById("categoryLabel").style.visibility = "hidden";
    document.getElementById("category").style.visibility = "hidden";
    nextCard.style.visibility = "visible";
    reset.style.visibility = "visible";
    gameContainer.style.visibility = "visible";
    gameActive = true;
    chooseCategory(categoryType.value);
});

// hide and unhide word
gameContainer.addEventListener("click", () => {
    if (gameActive) {
        if (cardWord.style.opacity == 0) {
            cardWord.style.opacity = 1;
            cardTap.textContent = "Tap to hide!";
        } else {
            cardWord.style.opacity = 0;
            cardTap.textContent = "Tap to reveal!";
        }
    }
});


nextCard.addEventListener("click", () => {
    if (nextCard.textContent == "Play Again") { // play again
        cardCount = 1;
        nextCard.textContent = "Next Player";
        chooseImposter();
        generateCards();
    } else { // cycle through players to assign imposter/not
        cardCount++;
        generateCards();
    }
});

// reload window to reset players/category because im too lazy to do it properly
reset.addEventListener("click", () => {
    window.location.reload();
});

window.onload = () => {
    playerCount++;

    // Create player section
    const playerDiv = document.createElement("div");
    playerDiv.className = "player";
    playerDiv.id = `player${playerCount}`;

    // Create input
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = `Player ${playerCount}`;
    nameInput.id = `playerInput${playerCount}`;

    // Assemble
    playerDiv.appendChild(nameInput);
    playersContainer.appendChild(playerDiv);
};
