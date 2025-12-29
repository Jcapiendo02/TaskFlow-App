// Timer logic

let timeLeft = 25 * 60;
let interval = null;

window.toggleTimer = function () {
  if (interval) {
    clearInterval(interval);
    interval = null;
    return;
  }

  interval = setInterval(() => {
    timeLeft--;
    document.getElementById("timerDisplay").innerText =
      new Date(timeLeft * 1000).toISOString().substr(14, 5);
  }, 1000);
};