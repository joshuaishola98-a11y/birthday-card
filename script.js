const messages = [
  "Wishing you a day filled with love and cheer!",
  "May your wishes come true!",
  "Here's to another year of fabulous you!",
  "Celebrate your special day to the fullest!",
];

document.getElementById("changeMessage").addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * messages.length);
  document.getElementById("message").textContent = messages[randomIndex];
});
