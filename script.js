const rock = document.getElementById("rock");
const rockWhole = document.querySelector(".rockWhole");

const pupilL = document.getElementById("pupilL");
const pupilR = document.getElementById("pupilR");

const blushL = document.createElement("div");
const blushR = document.createElement("div");
let blushTimerL = null;
let blushTimerR = null;

const eyeLX = 80;
const eyeRX = 205;
const eyeY = 210;

pupilL.style.left = eyeLX + "px";
pupilL.style.top  = eyeY + "px";
pupilR.style.left = eyeRX + "px";
pupilR.style.top  = eyeY + "px";

pupilL.style.opacity = 1;
pupilR.style.opacity = 1;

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
    setTimeout(() => love.remove(), 1000);

    //blushes
    blushL.className = "blush";
    blushL.style.left = "60px";
    blushL.style.top  = "230px";
    rockWhole.appendChild(blushL);
    clearTimeout(blushTimerL);
    blushTimerL = setTimeout(() => blushL.remove(), 3000);

    blushR.className = "blush";
    blushR.style.left = "207px";
    blushR.style.top  = "230px";
    rockWhole.appendChild(blushR);
    clearTimeout(blushTimerR);
    blushTimerR = setTimeout(() => blushR.remove(), 3000);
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