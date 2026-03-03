const canvas = document.getElementById("holiCanvas");
const ctx = canvas.getContext("2d");

let width, height;
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

let particles = [];
const PARTICLE_COUNT = 30;
const GRAVITY = 0.15;
const FRICTION = 0.97;

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = Math.random() * 8 + 2;
        this.vx = (Math.random() - 0.5) * 12;
        this.vy = (Math.random() - 0.5) * 12 - 5;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.vx *= FRICTION;
        this.vy *= FRICTION;
        this.vy += GRAVITY;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
        this.radius *= 0.98;
    }
}

function createBurst(x, y) {
    const hue = Math.floor(Math.random() * 360);
    const color = `hsl(${hue}, 80%, 60%)`;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle(x, y, color));
    }
}

// Interaction
let isDrawing = false;

canvas.addEventListener("mousedown", (e) => {
    isDrawing = true;
    createBurst(e.clientX, e.clientY);
});

window.addEventListener("mouseup", () => {
    isDrawing = false;
});

canvas.addEventListener("mousemove", (e) => {
    if (isDrawing) {
        // Continuous trail when dragging
        if (Math.random() > 0.5) {
            createBurst(e.clientX, e.clientY);
        }
    }
});

// Touch support
canvas.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    createBurst(touch.clientX, touch.clientY);
    isDrawing = true;
});

canvas.addEventListener("touchmove", (e) => {
    if (isDrawing) {
        const touch = e.touches[0];
        createBurst(touch.clientX, touch.clientY);
    }
});

canvas.addEventListener("touchend", () => {
    isDrawing = false;
});

function animate() {
    // Clear with trail effect
    ctx.fillStyle = "rgba(15, 23, 42, 0.15)"; // Match body background
    ctx.fillRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    requestAnimationFrame(animate);
}

// Initial splash hint
setTimeout(() => {
    createBurst(width / 2, height / 2);
}, 500);

// Automatic Sprinkling
function autoSprinkle() {
    if (!isDrawing) { // Only sprinkle if user isn't actively drawing
        const x = Math.random() * width;
        const y = Math.random() * height * 0.7; // Focus bursts in the top 70% of the screen
        createBurst(x, y);
    }
    // Random interval between 500ms and 2000ms
    setTimeout(autoSprinkle, Math.random() * 1500 + 500);
}

autoSprinkle();

animate();