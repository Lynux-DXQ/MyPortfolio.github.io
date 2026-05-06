// Intersection Observer for reveal-on-scroll
// SELECT ELEMENTS
const revealElements = document.querySelectorAll(
  ".reveal, .fade-up, .fade-left, .fade-right, .text-reveal"
);

// TEXT SPLITTER (for hero headline)
function splitText(element) {
  const text = element.innerText;
  element.innerHTML = "";

  text.split("").forEach((char, i) => {
    const span = document.createElement("span");
    span.innerText = char === " " ? "\u00A0" : char;
    span.style.transitionDelay = `${i * 0.03}s`;
    element.appendChild(span);
  });
}

// Apply split only to text-reveal elements
document.querySelectorAll(".text-reveal").forEach(splitText);

// INTERSECTION OBSERVER
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.15 }
);

// Observe all animation elements
revealElements.forEach((el) => observer.observe(el));

// PARTICLE SYSTEM
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
  }

  draw() {
    ctx.fillStyle = "#bc13fe";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});// CURSOR GLOW
const glow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
// PARALLAX EFFECT
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  document.querySelector(".hero").style.transform =
    `translateY(${scrollY * 0.2}px)`;
});

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
      radial-gradient(circle at ${x}px ${y}px,
      rgba(188,19,254,0.15),
      #1c1c1e 40%)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "#1c1c1e";
  });
});
