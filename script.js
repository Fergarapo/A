const PASSWORD = "NENA"

const form = document.getElementById("password-form");
const input = document.getElementById("password-input");
const errorMessage = document.getElementById("message");
const successScreen = document.getElementById("success-screen");

let redirecting = false;


form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (redirecting) return;


  const enteredPassword = input.value.trim().toUpperCase();

  if (enteredPassword === PASSWORD) {
    localStorage.setItem("isAuthenticated", "true");
    message.textContent = "";
    input.classList.remove("shake");
    showSuccessScreen();
  } else {
    errorMessage.textContent = "Contraseña incorrecta. Inténtalo de nuevo.";
    errorMessage.classList.add("message");
    input.classList.add("shake");

    setTimeout(() => {
      input.classList.remove("shake");
    }, 350);
  }

});



function showSuccessScreen() {
  redirecting = true;
  successScreen.hidden = false;
  celebrateConfetti();

  setTimeout(() => {
    window.location.href = "puzzles.html";
  }, 3000);
}


function celebrateConfetti() {
  const colors = ["#ff0a54", "#ff477e", "#ff7096", "#ff85a1", "#fbb1b1", "#f9bec7"];

  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("span");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = Math.random() * .8 + "s";
    confetti.style.animationDuration = Math.random() * 1.8 + 1.8 + "s";
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    successScreen.appendChild(confetti);
  }

}
