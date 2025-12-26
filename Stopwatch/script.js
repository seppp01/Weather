let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let laps = [];
let lastLapTime = 0;

const display = document.getElementById("display");
const lapsList = document.getElementById("laps");

function start() {
  if (timerInterval) return;

  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(updateTime, 10);
}

function stop() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function reset() {
  stop();
  elapsedTime = 0;
  lastLapTime = 0;
  laps = [];
  display.textContent = "00:00:00";
  lapsList.innerHTML = "";
}

function lap() {
  if (!timerInterval) return;

  const lapTime = elapsedTime - lastLapTime;
  lastLapTime = elapsedTime;
  laps.push(lapTime);

  renderLaps();
}

function updateTime() {
  elapsedTime = Date.now() - startTime;

  let ms = Math.floor((elapsedTime % 1000) / 10);
  let sec = Math.floor((elapsedTime / 1000) % 60);
  let min = Math.floor((elapsedTime / (1000 * 60)) % 60);

  display.textContent =
    String(min).padStart(2, "0") + ":" +
    String(sec).padStart(2, "0") + ":" +
    String(ms).padStart(2, "0");
}

function renderLaps() {
  lapsList.innerHTML = "";

  if (laps.length === 0) return;

  const fastest = Math.min(...laps);
  const slowest = Math.max(...laps);

  laps.forEach((lapTime, index) => {
    const li = document.createElement("li");

    let className = "";
    if (lapTime === fastest) className = "fastest";
    if (lapTime === slowest) className = "slowest";

    li.className = className;

    li.innerHTML = `
      <span>Lap ${index + 1}</span>
      <span>${formatTime(lapTime)}</span>
    `;

    lapsList.appendChild(li);
  });
}

function formatTime(time) {
  let ms = Math.floor((time % 1000) / 10);
  let sec = Math.floor((time / 1000) % 60);
  let min = Math.floor((time / (1000 * 60)) % 60);

  return (
    String(min).padStart(2, "0") + ":" +
    String(sec).padStart(2, "0") + ":" +
    String(ms).padStart(2, "0")
  );
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
