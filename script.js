const audio = document.getElementById("audio");
const playButton = document.getElementById("playButton");
const playIcon = document.getElementById("playIcon");
const playHint = document.getElementById("playHint");
const seek = document.getElementById("seek");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const player = document.querySelector(".player");
const lyricsContent = document.getElementById("lyricsContent");

const lyrics = [
  { time: 0.0, text: "Feel the sting? Feel the heat?" },
  { time: 2.4, text: "Tiger's here, bring on the beat!" },
  { time: 4.8, text: "Roar to the left, roar to the right!" },
  { time: 7.4, text: "We're on the attack, Balm Bite Back!" },
];

function clock(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function renderLyrics() {
  if (!lyrics.length) return;
  const activeIndex = lyrics.reduce((found, line, index) =>
    audio.currentTime >= line.time ? index : found, -1);
  lyricsContent.innerHTML = "";
  lyrics.forEach((line, index) => {
    const p = document.createElement("p");
    p.className = "lyric-line" + (index === activeIndex ? " active" : "");
    p.textContent = line.text;
    lyricsContent.appendChild(p);
  });
}

if (lyrics.length) {
  lyricsContent.innerHTML = "";
  lyrics.forEach(line => {
    const p = document.createElement("p");
    p.className = "lyric-line";
    p.textContent = line.text;
    lyricsContent.appendChild(p);
  });
}

playButton.addEventListener("click", async () => {
  if (audio.paused) {
    try { await audio.play(); }
    catch (error) { playHint.textContent = "TAP AGAIN TO PLAY"; }
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  player.classList.add("is-playing");
  playIcon.textContent = "Ⅱ";
  playButton.setAttribute("aria-label", "Pause music");
  playHint.textContent = "NOW PLAYING";
});
audio.addEventListener("pause", () => {
  player.classList.remove("is-playing");
  playIcon.textContent = "▶";
  playButton.setAttribute("aria-label", "Play music");
  playHint.textContent = "TAP TO PLAY THE JUICE";
});
audio.addEventListener("loadedmetadata", () => duration.textContent = clock(audio.duration));
audio.addEventListener("timeupdate", () => {
  currentTime.textContent = clock(audio.currentTime);
  if (!seek.matches(":active") && Number.isFinite(audio.duration)) {
    seek.value = (audio.currentTime / audio.duration) * 100;
  }
  renderLyrics();
});
seek.addEventListener("input", () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (Number(seek.value) / 100) * audio.duration;
  }
});
audio.addEventListener("ended", () => { seek.value = 0; });