let timer;
let minutes = 25;
let seconds = 0;
let isRunning = false;
let mode = "work"; // work / break

// Fungsi ganti section
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

// Update display timer
function updateDisplay() {
  let display = document.getElementById("time");
  if (!display) return;
  let min = minutes < 10 ? "0" + minutes : minutes;
  let sec = seconds < 10 ? "0" + seconds : seconds;
  display.textContent = `${min}:${sec}`;
}

// Start
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(timer);
          isRunning = false;
          document.getElementById("alarmSound").play();
          document.getElementById("status").textContent = "Waktu habis!";
          return;
        }
        minutes--;
        seconds = 59;
      } else {
        seconds--;
      }
      updateDisplay();
    }, 1000);
  }
}

// Pause
function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

// Reset
function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  minutes = mode === "work" ? 25 : 5;
  seconds = 0;
  updateDisplay();
}

// Ganti mode
function setMode(newMode) {
  mode = newMode;
  if (mode === "work") {
    minutes = 25;
    document.getElementById("status").textContent = "Sedang kerja";
  } else {
    minutes = 5;
    document.getElementById("status").textContent = "Sedang istirahat";
  }
  seconds = 0;
  updateDisplay();
}

window.onload = () => {
  showSection("profile"); // default tampil profile
  updateDisplay();
};
