const rock = document.getElementById("rock");
const rockWhole = document.querySelector(".rockWhole");

const blushL = document.createElement("div");
const blushR = document.createElement("div");
let blushTimerL = null;
let blushTimerR = null;

const pupilL = document.getElementById("pupilL");
const pupilR = document.getElementById("pupilR");

const eyeLX = 80;
const eyeRX = 205;
const eyeY = 210;

const nameInput = document.getElementById("nameInput");
const nameConfirm = document.getElementById("nameConfirm");
const rockName = document.getElementById("rockName");

pupilL.style.left = eyeLX + "px";
pupilL.style.top  = eyeY + "px";
pupilR.style.left = eyeRX + "px";
pupilR.style.top  = eyeY + "px";

pupilL.style.opacity = 1;
pupilR.style.opacity = 1;

// Rock "direct" interactions
rock.onclick = function() {
    //resets the rock to replay the animation
    rockWhole.classList.remove("pet");
    void rockWhole.offsetWidth
    rockWhole.classList.add("pet");

    //petting "animation"
    const love = document.createElement("div")
    love.textContent = "💖";
    love.className = "heart";

    const rect = rock.getBoundingClientRect();
    love.style.left = (rect.left+180+Math.random() * 60) + "px";
    love.style.top = (rect.top+130)  + "px";
    document.body.appendChild(love)
    setTimeout(function () { love.remove(); }, 1000);

    //blushes
    blushL.className = "blush";
    blushL.style.left = "60px";
    blushL.style.top  = "230px";
    rockWhole.appendChild(blushL);
    clearTimeout(blushTimerL);
    blushTimerL = setTimeout(function () { blushL.remove(); }, 3000);

    blushR.className = "blush";
    blushR.style.left = "207px";
    blushR.style.top  = "230px";
    rockWhole.appendChild(blushR);
    clearTimeout(blushTimerR);
    blushTimerR = setTimeout(function () { blushR.remove(); }, 3000);
}

function moveEye(pupil, eyeX, mouseX, mouseY, rockLeft, rockTop) {
    const distX = mouseX - (rockLeft + eyeX);
    const distY = mouseY - (rockTop  + eyeY);
    const dist = Math.sqrt(distX*distX + distY*distY) || 1;
    const travelAbil  = Math.min(10, dist+500);
    pupil.style.left = eyeX + (distX / dist) * travelAbil + "px";
    pupil.style.top = eyeY + (distY / dist) * travelAbil + "px";
}

document.onmousemove = function (e) {
  const r = rock.getBoundingClientRect();
  moveEye(pupilL, eyeLX, e.clientX, e.clientY, r.left, r.top);
  moveEye(pupilR, eyeRX, e.clientX, e.clientY, r.left, r.top);
};

// Action button stuff
const eat = document.getElementById("eat");
const sleep = document.getElementById("sleep");
const play = document.getElementById("play");

const notifications = document.getElementById("notifications");

let notificationsTimer;
let fadeTimer;

function createNotif(message) {
    clearTimeout(notificationsTimer);
    clearTimeout(fadeTimer)

    notifications.textContent = message;
    notifications.style.display = "block"
    notifications.style.opacity = "1";

    notificationsTimer = setTimeout(function() {
        notifications.style.opacity = "0";
        fadeTimer = setTimeout(function(){
            notifications.style.display = "none"
        }, 500)
    }, 2000);
    
}

eat.onclick = function() {
    gamePanel.style.display = "none";
    createNotif("Rocks don't need to eat silly!")
}

sleep.onclick = function() {
    gamePanel.style.display = "none";
    createNotif("Rocks don't need to sleep silly!")
}


const gamePanel = document.getElementById("gamePanel");
const gameResult = document.getElementById("gameResult");

let wins = 0;
let losses = 0;
let draws = 0;

play.onclick = function() {
    notifications.style.display = "none";

    if (gamePanel.style.display === "block") {
        gamePanel.style.display = "none";        
    } else {
        gamePanel.style.display = "block";
    }
};

function playGame(gameChoice) {
    const rockChoice = "rock";
    let result = "";

    if (gameChoice === "rock") {
        result = "ITS A DRAW! Great minds think alike!"
        draws++
    }

    else if (gameChoice === "paper") {
        result = "YOU WIN! Paper beats rock, how unexpected!"
        wins++
    }

    else if (gameChoice === "scissors") {
        result = "YOU LOSE! Rock beats scissors, the nerve!"
        losses++
    }

    gameResult.textContent = result;
    document.getElementById("wins").textContent = wins;
    document.getElementById("losses").textContent = losses;
    document.getElementById("draws").textContent = draws;
}

document.getElementById("rockChoice").onclick = function () {
    playGame('rock');
};

document.getElementById("paperChoice").onclick = function () {
    playGame('paper');
};

document.getElementById("scissorsChoice").onclick = function () {
    playGame('scissors');
};

//giving the rock a name
let savedName = localStorage.getItem("rockName");
if (savedName) {
    rockName.textContent = savedName;
    nameInput.value = savedName;
}

nameConfirm.onclick = function () {
    const newName = nameInput.value.trim();
    if(newName === "") {
        return;
    }
    localStorage.setItem("rockName", newName);
    rockName.textContent = newName;
}