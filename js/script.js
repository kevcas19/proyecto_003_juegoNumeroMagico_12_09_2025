// --- 1. SELECCIÓN DE ELEMENTOS DEL DOM (Estructura de HTML)---
// Guardamos en constantes los elementos del HTML con los que vamos a interactuar.
const guessInput = document.getElementById("guessInput");
const submitGuessBtn = document.getElementById("submitGuess");
const playAgainBtn = document.getElementById("playAgain");
const feedbackMessage = document.querySelector(".feedback-message");
const previousGuesses = document.querySelector(".previous-guesses");
const remainingGuessesSpan = document.querySelector(".remaining-guesses");

// --- 2. VARIABLES GLOBALES DEL JUEGO ---
// Estas variables mantendrán el estado del juego.
let magicNumber; // El número aleatorio que el jugador debe adivinar. //Let para variables globales
let attempts; // El contador de intentos.
let guessList; // Un array para guardar los números ya intentados.
const maxAttempts = 10; // El número máximo de intentos permitidos.

// --- 3. INICIO DEL JUEGO ---
// Llamamos a la función para que el juego se configure al cargar la página.
initializeGame();

// --- 4. EVENT LISTENERS (ESCUCHADORES DE EVENTOS) ---
// Estos son los "disparadores" que ejecutan nuestro código cuando el usuario interactúa.
submitGuessBtn.addEventListener("click", checkGuess);
playAgainBtn.addEventListener("click", initializeGame);

// --- 5. FUNCIÓN PRINCIPAL: INICIALIZAR O REINICIAR EL JUEGO ---
/**
 * Configura el juego a su estado inicial.
 * Genera un nuevo número mágico y resetea los contadores y la interfaz.
 */
function initializeGame() {
  // Generamos un número aleatorio entre 1 y 100.
  magicNumber = Math.floor(Math.random() * 100) + 1;

  // Reseteamos las variables del juego.
  attempts = 0;
  guessList = [];

  // Reseteamos la interfaz gráfica.
  feedbackMessage.textContent = "";
  feedbackMessage.className = "feedback-message"; // Limpiamos clases de color (win/lose/hint)
  previousGuesses.textContent = "";
  remainingGuessesSpan.textContent = maxAttempts;
  guessInput.value = "";
  guessInput.disabled = false;
  submitGuessBtn.disabled = false;
  playAgainBtn.classList.add("hidden"); // Ocultamos el botón de "Jugar de nuevo".
}

// --- 6. FUNCIÓN PRINCIPAL: COMPROBAR EL INTENTO DEL JUGADOR ---
/** 
 * Se ejecuta cada vez que el jugador envía un número.
 * Valida la entrada, la compara con el número mágico y actualiza el estado del juego.
 */
function checkGuess() {
  const userGuess = parseInt(guessInput.value);

  // Validación: nos aseguramos de que sea un número válido.
  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    setFeedback("Please, enter a valid number between 1 and 100.", "hint");
    return; // Detenemos la función si la entrada no es válida.
  }

  // Actualizamos el estado del juego.
  attempts++;
  guessList.push(userGuess);

  // Actualizamos la interfaz.
  remainingGuessesSpan.textContent = maxAttempts - attempts;
  previousGuesses.textContent = guessList.join(", "); // Mostramos los números separados por coma.

  // Comparamos el intento con el número mágico.
  if (userGuess === magicNumber) {
    endGame(true); // El jugador ganó.
  } else if (attempts >= maxAttempts) {
    endGame(false); // El jugador perdió porque se quedó sin intentos.
  } else {
    // Damos una pista si el juego continúa.
    const hint = userGuess < magicNumber ? "Higher!" : "Lower!";
    setFeedback(hint, "hint");
  }

  // Limpiamos el campo de entrada para el siguiente intento.
  guessInput.value = "";
  guessInput.focus(); // Ponemos el foco de nuevo en el input.
}

// --- 7. FUNCIÓN PARA GESTIONAR EL FINAL DEL JUEGO ---
/**
 * Finaliza el juego, mostrando el mensaje de victoria o derrota.
 * @param {boolean} didWin - true si el jugador ganó, false si perdió.
 */
function endGame(didWin) { //Función donde se decide si se ganó o perdió, y qué mensaje muestra
  guessInput.disabled = true;
  submitGuessBtn.disabled = true;
  playAgainBtn.classList.remove("hidden");

  if (didWin) {
    setFeedback(
      `Congratulations! 🎉✨ You guessed the number ${magicNumber} in ${attempts} attempts.`,
      "win"
    );
  } else {
    setFeedback(`Game over! The magic number was ${magicNumber}.`, "lose");
  }
}

// --- 8. FUNCIÓN AUXILIAR PARA MOSTRAR MENSAJES ---
/**
 * Actualiza el texto y el color del mensaje de retroalimentación.
 * @param {string} message - El mensaje a mostrar.
 * @param {string} type - El tipo de mensaje ('win', 'lose', 'hint') para aplicar el estilo CSS.
 */
function setFeedback(message, type) {
  feedbackMessage.textContent = message;
  feedbackMessage.className = `feedback-message ${type}`; // Añadimos la clase de color.
}
