const screens = document.querySelectorAll(".screen");
let current = 0;
const song = document.getElementById("birthdaySong");

// Auto move from loading
setTimeout(() => {
  nextScreen();
}, 3000);

function nextScreen() {

  // STOP music when leaving cake screen
  if (current === 2) {
    song.pause();
    song.currentTime = 0;
  }

  // move to next screen
  screens[current].classList.remove("active");
  current++;
  screens[current].classList.add("active");

  // PLAY music when cake screen opens
  if (current === 2) {
    song.play();
  }
}


// Cake logic
function decorateCake() {
  document.getElementById("cake").textContent = "🎂✨";
  document.getElementById("decorateBtn").classList.add("hidden");
  document.getElementById("candleBtn").classList.remove("hidden");
}

function lightCandle() {

  // Show flame
  document.getElementById("flame").classList.remove("hidden");

  // Happy Birthday popup
  setTimeout(() => {
    alert("🎉 Happy Birthday Cutiepieee! 🎉");
  }, 300);

  // Move to next screen after a moment
  setTimeout(() => {
    nextScreen();
  }, 2000);
}


// Balloon logic
let popped = 0;
document.querySelectorAll(".balloon").forEach(balloon => {
  balloon.addEventListener("click", () => {
    if (balloon.classList.contains("popped")) return;

    balloon.classList.add("popped");
    document.getElementById("balloon-text").innerHTML +=
      balloon.dataset.word + " ";

    popped++;
    if (popped === 4) {
      document.getElementById("balloonNext").classList.remove("hidden");
    }
  });
});

// Message open
function openMessage() {
  document.getElementById("messageText").classList.remove("hidden");
  document.getElementById("messageNext").classList.remove("hidden");
}

// Gift
function openGift() {
  nextScreen();
}
