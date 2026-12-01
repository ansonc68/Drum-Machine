const drumPads = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display");

function playSound(key) {
  const audio = document.getElementById(key);

  if (!audio) return;

  audio.currentTime = 0;
  audio.play();

  const pad = audio.parentElement;
  display.textContent = pad.id;
}

// Mouse click functionality
drumPads.forEach(pad => {
  pad.addEventListener("click", () => {
    const key = pad.querySelector("audio").id;
    playSound(key);
  });
});

// Keyboard functionality
document.addEventListener("keydown", event => {
  const key = event.key.toUpperCase();

  if ("QWEASDZXC".includes(key)) {
    playSound(key);
  }
});
