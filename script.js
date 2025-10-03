let timer = document.getElementById("timer");
let startBtn = document.getElementById("start");
let pauseBtn = document.getElementById("pause");
let resetBtn = document.getElementById("reset");
let lapBtn = document.getElementById("lap");
let laps = document.getElementById("laps");

let hours = 0, minutes = 0, seconds = 0;
let interval;
let running = false;

function updateTimer() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  timer.textContent = `${h}:${m}:${s}`;
}

function startTimer() {
  if (!running) {
    running = true;
    interval = setInterval(() => {
      seconds++;
      if (seconds == 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes == 60) {
        minutes = 0;
        hours++;
      }
      updateTimer();
    }, 1000);
  }
}

function pauseTimer() {
  running = false;
  clearInterval(interval);
}

function resetTimer() {
  running = false;
  clearInterval(interval);
  hours = 0;
  minutes = 0;
  seconds = 0;
  updateTimer();
  laps.innerHTML = "";
}

function recordLap() {
  if (running) {
    let li = document.createElement("li");
    li.textContent = timer.textContent;
    laps.appendChild(li);
  }
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);

// Initialize display
updateTimer();
