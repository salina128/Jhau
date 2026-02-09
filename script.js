// Smooth scroll to section
function scrollToSection(n) {
  document.querySelector(`.section${n}`).scrollIntoView({ behavior: 'smooth' });
}

// Section 2: rotating wishes
const wishes = document.querySelectorAll("#wishes p");
let current = 0;
wishes.forEach(w => w.style.display = "none");
wishes[0].style.display = "block";

setInterval(() => {
  wishes.forEach(w => w.style.display = "none");
  wishes[current].style.display = "block";
  current = (current + 1) % wishes.length;
}, 4000);

// Section 1: chocolate hearts raining
function createChocolateHeart() {
  const el = document.createElement("div");
  el.textContent = "🍫";
  el.style.position = "absolute";
  el.style.left = Math.random()*100 + "vw";
  el.style.top = "-20px";
  el.style.fontSize = (Math.random()*24+14) + "px";
  el.style.opacity = 0.8;
  document.querySelector(".chocolate-hearts").appendChild(el);
  setTimeout(()=> el.remove(), 5000);
}
setInterval(createChocolateHeart, 300);

// Section 3: Open gift letter-by-letter + autoplay song
const giftBtn = document.getElementById("openGiftBtn");
const giftText = document.getElementById("giftText");
const song = document.getElementById("song");
const message = "Suraj ❤️ Salina — Happy Chocolate Day! 🍫💖";

giftBtn.addEventListener("click", () => {
  song.play();
  giftText.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    if(i < message.length) {
      giftText.textContent += message[i];
      i++;
    } else {
      clearInterval(interval);
    }
  }, 100); // 100ms per character
});

// Floating emojis in Section 3
function createFloating(icon) {
  const el = document.createElement("div");
  el.textContent = icon;
  el.style.left = Math.random()*100 + "vw";
  el.style.bottom = "-20px";
  el.style.fontSize = (Math.random()*24+18) + "px";
  el.style.opacity = 0.8;
  document.querySelector(".section3").appendChild(el);
  setTimeout(()=> el.remove(), 7000);
}

// Continuous floating chocolates & hearts
setInterval(()=> createFloating("🍫"), 600);
setInterval(()=> createFloating("❤️"), 800);
setInterval(()=> createFloating("💖"), 1000);