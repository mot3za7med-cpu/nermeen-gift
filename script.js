const PASSWORD = "8/3/2008"; // This is a front-end demo password, not secure authentication.

const gate = document.getElementById("gate");
const gift = document.getElementById("gift");
const passwordInput = document.getElementById("password");
const feedback = document.getElementById("feedback");

function unlockGift() {
  if (passwordInput.value.trim() === PASSWORD) {
    gate.classList.add("hidden");
    gift.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "smooth"});
    startPetals();
  } else {
    feedback.textContent = "Not quite! Try the password again 💗";
    passwordInput.select();
  }
}

document.getElementById("unlock").addEventListener("click", unlockGift);
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") unlockGift();
});

document.getElementById("open-note").addEventListener("click", () => {
  document.getElementById("secret-note").classList.remove("hidden");
  document.getElementById("open-note").classList.add("hidden");
});

function startPetals() {
  const layer = document.getElementById("petals");
  const symbols = ["💗", "🌸", "✿", "💕"];
  setInterval(() => {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 15) + "px";
    petal.style.animationDuration = (6 + Math.random() * 5) + "s";
    layer.appendChild(petal);
    setTimeout(() => petal.remove(), 11500);
  }, 850);
}
