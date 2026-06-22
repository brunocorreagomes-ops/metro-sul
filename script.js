// script.js
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
let arcs = [];

class Particle {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height * 0.6;
        this.size = Math.random() * 3.5 + 1;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
        this.hue = Math.random() > 0.5 ? 190 : 25; // blue or orange
        this.life = 300 + Math.random() * 200;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Gentle gravity pull toward center-bottom
        const centerX = width / 2;
        this.speedX += (centerX - this.x) * 0.00008;
        
        this.life--;
        if (this.life <= 0 || this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
            this.reset();
        }
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.life / 400;
        ctx.fillStyle = `hsl(${this.hue}, 100%, 75%)`;
        ctx.shadowBlur = 20;
        ctx.shadowColor = `hsl(${this.hue}, 100%, 70%)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Small tail
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.speedX * 8, this.y - this.speedY * 8);
        ctx.strokeStyle = `hsl(${this.hue}, 100%, 65%)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
    }
}

class Arc {
    constructor() {
        this.angle = Math.random() * Math.PI * 2;
        this.radius = 120 + Math.random() * 280;
        this.speed = 0.003 + Math.random() * 0.008;
        this.opacity = 0.15 + Math.random() * 0.25;
        this.hueShift = Math.random() * 40;
    }
    
    update() {
        this.angle += this.speed;
    }
    
    draw() {
        ctx.save();
        ctx.translate(width / 2, height * 0.55);
        ctx.strokeStyle = `hsla(195, 100%, 75%, ${this.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#00f3ff';
        
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, this.angle, this.angle + Math.PI * 1.6);
        ctx.stroke();
        ctx.restore();
    }
}

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

function init() {
    particles = [];
    arcs = [];
    
    for (let i = 0; i < 140; i++) {
        particles.push(new Particle());
    }
    
    for (let i = 0; i < 7; i++) {
        arcs.push(new Arc());
    }
}

function animate() {
    ctx.fillStyle = 'rgba(5, 5, 15, 0.12)';
    ctx.fillRect(0, 0, width, height);
    
    // Update and draw arcs
    arcs.forEach(arc => {
        arc.update();
        arc.draw();
    });
    
    // Update and draw particles
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    
    // Occasional bright flash
    if (Math.random() < 0.015) {
        ctx.save();
        ctx.globalAlpha = 0.15;
        ctx.fillStyle = '#ff9900';
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
    }
    
    requestAnimationFrame(animate);
}

// Mouse interaction
let mouseX = 0, mouseY = 0;
window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

window.addEventListener('resize', () => {
    resizeCanvas();
});

document.addEventListener('DOMContentLoaded', () => {
    resizeCanvas();
    init();
    animate();
    
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Intersection observer for subtle reveals
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.15 });
    
    document.querySelectorAll('.release-card, .pillar, .social-link').forEach(el => {
        el.style.transition = 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        observer.observe(el);
    });
});