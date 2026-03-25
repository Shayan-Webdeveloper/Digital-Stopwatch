let timer = null;
  let startTime = 0;
  let elapsedTime = 0;
  let running = false;
  let start = document.getElementById("start")
  let pause = document.getElementById("pause")
  let reset = document.getElementById("reset")

  start.addEventListener("click", function start() {
    if (!running) {
      running = true;
      startTime = Date.now() - elapsedTime;

      timer = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
      }, 10);
    }
  })
  pause.addEventListener("click", function pause() {
    if (running) {
      running = false;
      clearInterval(timer);
    }
  })
  reset.addEventListener("click", function reset() {
    running = false;
    clearInterval(timer);
    elapsedTime = 0;
    updateDisplay();

})

function updateDisplay() {
  let time = elapsedTime;

  let ms = Math.floor((time % 1000) / 10);
  let sec = Math.floor((time / 1000) % 60);
  let min = Math.floor((time / (1000 * 60)) % 60);

  document.getElementById("display").textContent =
    String(min).padStart(2, '0') + ":" +
    String(sec).padStart(2, '0') + ":" +
    String(ms).padStart(2, '0');
}