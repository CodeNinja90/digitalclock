const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const ampmEl = document.getElementById("ampm");
const dateEl = document.getElementById("date");
const stopwatchEl = document.getElementById("stopwatch");
const startStopBtn = document.getElementById("startStopBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsEl = document.getElementById("laps");

function pad(value, size = 2) {
  return String(value).padStart(size, "0");
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(now.getMinutes());
  secondsEl.textContent = pad(now.getSeconds());
  ampmEl.textContent = ampm;
  dateEl.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

let stopwatchInterval = null;
let startTime = 0;
let elapsed = 0;
let lastLapAt = 0;
let lapCount = 0;

function formatTime(ms) {
  const totalCs = Math.floor(ms / 10);
  const centiseconds = totalCs % 100;
  const totalSeconds = Math.floor(totalCs / 100);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
}

function renderStopwatch() {
  const current = elapsed + (stopwatchInterval ? Date.now() - startTime : 0);
  stopwatchEl.textContent = formatTime(current);
}

function start() {
  startTime = Date.now();
  stopwatchInterval = setInterval(renderStopwatch, 10);
  startStopBtn.textContent = "Stop";
  startStopBtn.classList.add("running");
  lapBtn.disabled = false;
  resetBtn.disabled = false;
}

function stop() {
  elapsed += Date.now() - startTime;
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
  startStopBtn.textContent = "Start";
  startStopBtn.classList.remove("running");
  lapBtn.disabled = true;
  renderStopwatch();
}

function reset() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
  startTime = 0;
  elapsed = 0;
  lastLapAt = 0;
  lapCount = 0;
  lapsEl.innerHTML = "";
  startStopBtn.textContent = "Start";
  startStopBtn.classList.remove("running");
  lapBtn.disabled = true;
  resetBtn.disabled = true;
  renderStopwatch();
}

function lap() {
  const current = elapsed + Date.now() - startTime;
  const split = current - lastLapAt;
  lastLapAt = current;
  lapCount += 1;

  const item = document.createElement("li");
  item.innerHTML = `<span>Lap ${lapCount}</span><strong>${formatTime(split)}</strong><span>${formatTime(current)}</span>`;
  lapsEl.prepend(item);
}

startStopBtn.addEventListener("click", () => {
  if (stopwatchInterval) {
    stop();
  } else {
    start();
  }
});

lapBtn.addEventListener("click", lap);
resetBtn.addEventListener("click", reset);

updateClock();
setInterval(updateClock, 1000);
renderStopwatch();
