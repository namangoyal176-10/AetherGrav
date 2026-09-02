const canvas = document.getElementById('simCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const numParticles = 40;

// Physics configuration
let gravity = 0.5; // Upward force (positive means upward in our math)
let frequency = 0.05; // Oscillation frequency
let particleMass = 1.0;

function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height || 500;
}
window.addEventListener('resize', resize);

class Particle {
    constructor() {
        this.radius = Math.random() * 4 + 2;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.color = '#00f2fe';
        this.time = Math.random() * 100;
        this.baseAlpha = Math.random() * 0.5 + 0.5;
    }

    update() {
        // Apply upward anti-gravity force
        // Canvas Y is downwards, so negative acceleration goes UP.
        let a_y = -gravity / particleMass;
        
        this.vy += a_y;
        
        // Add sinusoidal field instability to x velocity
        this.time += frequency;
        this.vx += Math.sin(this.time) * 0.2;

        // Dampening (simulates field viscosity)
        this.vx *= 0.98;
        this.vy *= 0.98;

        this.x += this.vx;
        this.y += this.vy;

        // Boundaries with dampening bounce
        // Ceiling
        if (this.y - this.radius < 0) {
            this.y = this.radius;
            this.vy *= -0.7;
        }
        // Floor
        if (this.y + this.radius > canvas.height) {
            this.y = canvas.height - this.radius;
            this.vy *= -0.7;
        }

        // Walls
        if (this.x - this.radius < 0) {
            this.x = this.radius;
            this.vx *= -0.8;
        }
        if (this.x + this.radius > canvas.width) {
            this.x = canvas.width - this.radius;
            this.vx *= -0.8;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        
        // Glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        
        // Pulsing opacity
        const pulse = Math.abs(Math.sin(this.time * 0.5)) * 0.3;
        ctx.fillStyle = `rgba(0, 242, 254, ${this.baseAlpha - pulse})`;
        
        ctx.fill();
        ctx.closePath();
    }
}

function init() {
    resize();
    particles = [];
    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }
    animate();
}

function animate() {
    // Clear with slight trailing effect
    ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw background grid lightly
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.03)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < canvas.width; i += 50) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
    }
    for (let i = 0; i < canvas.height; i += 50) {
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
    }
    ctx.stroke();

    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

// UI Event Listeners
const forceSlider = document.getElementById('forceSlider');
const forceVal = document.getElementById('forceVal');
if (forceSlider) {
    forceSlider.addEventListener('input', (e) => {
        gravity = parseFloat(e.target.value);
        forceVal.innerText = gravity.toFixed(2);
    });
}

const freqSlider = document.getElementById('freqSlider');
const freqVal = document.getElementById('freqVal');
if (freqSlider) {
    freqSlider.addEventListener('input', (e) => {
        frequency = parseFloat(e.target.value);
        freqVal.innerText = frequency.toFixed(3);
    });
}

const massSlider = document.getElementById('massSlider');
const massVal = document.getElementById('massVal');
if (massSlider) {
    massSlider.addEventListener('input', (e) => {
        particleMass = parseFloat(e.target.value);
        massVal.innerText = particleMass.toFixed(1);
    });
}

// Start simulation when DOM is ready
document.addEventListener('DOMContentLoaded', init);
