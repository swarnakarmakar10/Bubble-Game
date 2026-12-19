const game = document.getElementById("game");
const scoreEl = document.getElementById("score");
const levelEl = document.getElementById("LevelName");
const countEl = document.getElementById("count");
const timeEl = document.getElementById("time");
const messageEl = document.getElementById("message");

let score = 0;
let count = 0;
let time = 60;
let running = true;

// Level depends on score
function getLevel() {
    if (score < 10) return { name: "Easy", size: 70, delay: 1000, life: 4000 };
    if (score < 25) return { name: "Medium", size: 55, delay: 700, life: 3000 };
    return { name: "Hard", size: 40, delay: 450, life: 2000 };
}

function updateScreen() {
    scoreEl.textContent = score;
    countEl.textContent = count;
    levelEl.textContent = getLevel().name;
    timeEl.textContent = time;
}

function createBubble() {
    if (!running || count >= 10) return;

    const level = getLevel();
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.style.width = level.size + "px";
    bubble.style.height = level.size + "px";
    bubble.style.left = Math.random() * (game.clientWidth - level.size) + "px";
    bubble.style.top = Math.random() * (game.clientHeight - level.size) + "px";

    // Pop on click
    bubble.onclick = function () {
        bubble.remove();
        count--;
        score++;
        updateScreen();
    };

    game.appendChild(bubble);
    count++;
    updateScreen();

    // Bubble disappears if not popped in time
    setTimeout(function () {
        if (bubble.parentNode) {
            bubble.remove();
            count--;
            updateScreen();
        }
    }, level.life);
}

// Spawn loop (delay changes with level)
function spawnLoop() {
    if (!running) return;
    createBubble();
    setTimeout(spawnLoop, getLevel().delay);
}

// Countdown timer
const timer = setInterval(function () {
    time--;
    updateScreen();
    if (time <= 0) {
        running = false;
        clearInterval(timer);
        game.innerHTML = "";
        count = 0;
        updateScreen();
        messageEl.textContent = "Time's up! You popped " + score + " bubbles.";
    }
}, 1000);

updateScreen();
spawnLoop();