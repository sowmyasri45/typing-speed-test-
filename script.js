const textToType = document.getElementById("textToType").textContent.trim();
const inputArea = document.getElementById("inputArea");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const timeDisplay = document.getElementById("time");
const speedDisplay = document.getElementById("speed");

let startTime, endTime;
let timerInterval;

startBtn.addEventListener("click", () => {
  inputArea.disabled = false;
  inputArea.value = "";
  inputArea.focus();
  startTime = new Date().getTime();
  timeDisplay.textContent = "0";
  speedDisplay.textContent = "0";

  timerInterval = setInterval(() => {
let elapsedTime = ((new Date().getTime() - startTime) / 1000).toFixed(1);
    timeDisplay.textContent = elapsedTime;
  }, 100);
});

inputArea.addEventListener("input", () => {
  if (inputArea.value.trim() === textToType) {
    clearInterval(timerInterval);
    endTime = new Date().getTime();
    const totalTime = (endTime - startTime) / 1000; // in seconds
    const wordCount = textToType.split(" ").length;
    const speed = Math.round((wordCount / totalTime) * 60);

    timeDisplay.textContent = totalTime.toFixed(2);
    speedDisplay.textContent = speed;
    inputArea.disabled = true;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  inputArea.disabled = true;
  inputArea.value = "";
  timeDisplay.textContent = "0";
  speedDisplay.textContent = "0";
});



