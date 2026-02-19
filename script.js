let score = 0;
let lives = 5;
let time = 60;
let highScore = localStorage.getItem("highScore") || 0;

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matches = 0;
let timerInterval;

// Sounds
let correctSound = new Audio("https://freesound.org/data/previews/109/109662_945474-lq.mp3");
let wrongSound = new Audio("https://freesound.org/data/previews/331/331912_3248244-lq.mp3");
let bgMusic = new Audio("https://freesound.org/data/previews/415/415209_5121236-lq.mp3");
bgMusic.loop = true;

function startGame() {
    let name = document.getElementById("name").value;
    let gender = document.getElementById("gender").value;

    if (name === "" || gender === "") {
        alert("Please fill all details");
        return;
    }

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("modePage").style.display = "block";
}

function setMode(mode) {
    if (mode === "Easy") {
        lives = 5;
        time = 60;
    } else if (mode === "Medium") {
        lives = 4;
        time = 45;
    } else {
        lives = 3;
        time = 30;
    }

    document.getElementById("modePage").style.display = "none";
    document.getElementById("gamePage").style.display = "block";

    document.getElementById("welcome").innerText =
        "Welcome " + document.getElementById("name").value;

    document.getElementById("mode").innerText = "Mode: " + mode;
    document.getElementById("lives").innerText = lives;
    document.getElementById("time").innerText = time;
    document.getElementById("highScore").innerText = highScore;

    bgMusic.play();
    createBoard();
    startTimer();
}

function createBoard() {
    const board = document.getElementById("gameBoard");
    board.innerHTML = "";

    let symbols = ["🍎","🍌","🍇","🍒","🍍","🥝","🍓","🍉"];
    symbols = symbols.concat(symbols); // duplicate for pairs
    symbols.sort(() => 0.5 - Math.random());

    symbols.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.innerText = "?";
        card.addEventListener("click", flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard || this === firstCard) return;

    this.innerText = this.dataset.symbol;

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    lockBoard = true;

    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        score += 10;
        matches++;
        correctSound.play();
        document.getElementById("result").innerText = "✅ Correct Match! +10 Points";
        resetTurn();
    } else {
        lives--;
        wrongSound.play();
        document.getElementById("result").innerText = "❌ Wrong Match! -1 Life";
        setTimeout(() => {
            firstCard.innerText = "?";
            secondCard.innerText = "?";
            resetTurn();
        }, 800);
    }

    document.getElementById("score").innerText = score;
    document.getElementById("lives").innerText = lives;

    if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
        document.getElementById("highScore").innerText = highScore;
    }

    if (lives <= 0) {
        alert("Game Over! No Lives Left");
        location.reload();
    }

    if (matches === 8) {
        alert("🎉 Congratulations! You Won!");
        location.reload();
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function startTimer() {
    timerInterval = setInterval(() => {
        time--;
        document.getElementById("time").innerText = time;

        if (time <= 0) {
            clearInterval(timerInterval);
            alert("Time Over! Game Over!");
            location.reload();
        }
    }, 1000);
}

function restartGame() {
    location.reload();
}
