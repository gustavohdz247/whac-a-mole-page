const holes = document.querySelectorAll('.hole');
const scoreBoard = document.getElementById('score');
const timeBoard = document.getElementById('time');
const moles = document.querySelectorAll('.mole');
const startBtn = document.getElementById('start-btn');

let lastHole;
let timeUp = false;
let score = 0;
let playingTime = 20;
let countdownTimer;

// Generar un tiempo aleatorio para que el topo se quede asomado
function randomTime(min, max) {
    return Math.round(Math.random() * (max - min) + min);
}

// Escoger un agujero aleatorio sin que se repita el ultimo
function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    
    if (hole === lastHole) {
        return randomHole(holes);
    }
    
    lastHole = hole;
    return hole;
}

// Función para hacer que el topo salga
function peep() {
    const time = randomTime(400, 1000);
    const hole = randomHole(holes);
    hole.classList.add('up');
    
    setTimeout(() => {
        hole.classList.remove('up');
        if (!timeUp) peep();
    }, time);
}

function updateTimer() {
    if(playingTime > 0) {
        playingTime--;
        timeBoard.textContent = playingTime;
    } else {
        clearInterval(countdownTimer);
        timeUp = true;
        startBtn.textContent = "Jugar de nuevo";
        startBtn.disabled = false;
    }
}

function startGame() {
    scoreBoard.textContent = 0;
    timeBoard.textContent = 20;
    timeUp = false;
    score = 0;
    playingTime = 20;
    startBtn.disabled = true;
    startBtn.textContent = "Jugando...";
    
    clearInterval(countdownTimer);
    countdownTimer = setInterval(updateTimer, 1000);
    
    peep();
}

function whack(e) {
    // Evitar trampa simulando clics mediante código (isTrusted asegura click real)
    if(!e.isTrusted) return; 

    // Solo golpear si estaba asomado
    if (!this.parentElement.classList.contains('up')) return;
    
    score++;
    this.parentElement.classList.remove('up');
    scoreBoard.textContent = score;

    // Añadir animación vibrante
    this.classList.add('whacked');
    setTimeout(() => {
        this.classList.remove('whacked');
    }, 200);
}

moles.forEach(mole => mole.addEventListener('click', whack));
startBtn.addEventListener('click', startGame);
