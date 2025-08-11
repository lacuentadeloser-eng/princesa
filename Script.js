const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

// Ajusta el tamaño del canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Caracteres románticos
const romanticChars = "♥ TE AMO ♥ 💖 💕 💘 💓 💗 💞 💝 AMOR ♥";
const charsArray = romanticChars.split("");

const fontSize = 18;
const columns = Math.floor(canvas.width / fontSize);

// Posiciones Y de cada columna
const drops = Array(columns).fill(1);

// Dibuja el efecto Matrix romántico
function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff69b4";
    ctx.font = fontSize + "px Arial";

    for (let i = 0; i < drops.length; i++) {
        const text = charsArray[Math.floor(Math.random() * charsArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 50);

// Frases románticas
const frases = [
    "Eres mi lugar favorito 💖",
    "Contigo todo es mejor 💕",
    "Mi corazón late por ti 💓",
    "Siempre juntos 💞",
    "Eres mi sueño hecho realidad 💝"
];

const romanticText = document.getElementById("romanticText");
let fraseIndex = 0;

function cambiarFrase() {
    romanticText.textContent = frases[fraseIndex];
    fraseIndex = (fraseIndex + 1) % frases.length;
}
setInterval(cambiarFrase, 4000);
cambiarFrase();
