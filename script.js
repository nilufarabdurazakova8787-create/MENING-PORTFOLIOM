const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(item => observer.observe(item));

document.getElementById('year').textContent = new Date().getFullYear();

const phrases = ['IT yo‘nalishida izlanuvchi', 'Kelajak dasturchisi', 'Yangi g‘oyalar sari'];
const typedText = document.getElementById('typedText');
let phraseIndex = 0;
let charIndex = phrases[0].length;
let deleting = true;

function typeLoop() {
  const current = phrases[phraseIndex];
  if (deleting) {
    charIndex--;
    typedText.textContent = current.slice(0, Math.max(0, charIndex));
    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typeLoop, 350);
      return;
    }
  } else {
    const next = phrases[phraseIndex];
    charIndex++;
    typedText.textContent = next.slice(0, charIndex);
    if (charIndex >= next.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}

setTimeout(typeLoop, 2200);
