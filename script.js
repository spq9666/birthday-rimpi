// Typewriter effect
const text = "I hope your birthday is as amazing as you are. Thank you for existing 💖";
let i = 0;
function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 60);
    }
}
typeWriter();

// Image slideshow with your images
const images = [
    "https://i.ibb.co/KjfLNn2s/retouch-2025072112210882.jpg",
    "https://i.ibb.co/mrPH4J9q/1742478592481.jpg",
    "https://i.ibb.co/fdRK7Pq5/IMG-20251121-WA0015.jpg"
];

let index = 0;
setInterval(() => {
    document.getElementById("slideImg").src = images[index];
    index = (index + 1) % images.length;
}, 1800);

// popup + confetti
const popup = document.getElementById("popup");
document.getElementById("surpriseBtn").onclick = () => {
    popup.style.display = "flex";
    createConfetti();
};

document.getElementById("closeBtn").onclick = () => {
    popup.style.display = "none";
};

function createConfetti() {
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.background = hsl(${Math.random() * 360}, 100%, 50%);
        confetti.style.animationDuration = (Math.random() * 2 + 3) + "s";
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 3500);
    }
}