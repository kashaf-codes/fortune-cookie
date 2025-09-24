const fortunes = [
  "🌟 Great success is coming your way!",
  "😊 A smile is your best accessory today.",
  "💡 Your ideas will inspire others.",
  "🍀 Luck is on your side.",
  "🔥 Take the risk, it will pay off!",
  "🌸 Happiness blooms from within.",
  "🚀 Big opportunities are ahead!",
  "🌊 Go with the flow and stay calm.",
  "🎉 A surprise celebration awaits you.",
  "💖 Love and kindness will find you."
];

function revealFortune() {
  const fortuneBox = document.getElementById("fortuneBox");
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  const randomFortune = fortunes[randomIndex];

  // Add animation effect
  fortuneBox.style.opacity = 0;
  setTimeout(() => {
    fortuneBox.textContent = randomFortune;
    fortuneBox.style.opacity = 1;
  }, 300);
}
