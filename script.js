/* ============================================================
   PORTFOLIO – Joelson Frédéric RAFANOMEZANTSOA
   script.js
   ============================================================ */

// ── THEME (mode clair / sombre) ──────────────────────────────
const html        = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
  localStorage.setItem('theme', theme);
}

// Restaurer le thème enregistré
applyTheme(localStorage.getItem('theme') || 'light');

themeToggle.addEventListener('click', () => {
  applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ── MENU HAMBURGER (mobile) ───────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});

// Fermer le menu au clic sur un lien
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// ── HEADER : fond au défilement ──────────────────────────────
const header = document.getElementById('header');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveLink();
  toggleBackToTop();
}

window.addEventListener('scroll', onScroll, { passive: true });

// ── LIEN ACTIF dans le menu ───────────────────────────────────
const sections = Array.from(document.querySelectorAll('section[id]'));
const links    = Array.from(document.querySelectorAll('.nav-link'));

function updateActiveLink() {
  const scrollY = window.scrollY + 100;
  let current   = sections[0].id;

  sections.forEach(sec => {
    if (sec.offsetTop <= scrollY) current = sec.id;
  });

  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

// ── BOUTON RETOUR EN HAUT ─────────────────────────────────────
const backToTop = document.getElementById('back-to-top');

function toggleBackToTop() {
  backToTop.classList.toggle('visible', window.scrollY > 400);
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── ANIMATION AU DÉFILEMENT (IntersectionObserver) ───────────
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animer les barres de langue au premier passage
        entry.target.querySelectorAll('.language-fill').forEach(bar => {
          bar.style.width = bar.style.width; // déclenche la transition CSS
        });
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeEls.forEach(el => observer.observe(el));

// ── EFFET MACHINE À ÉCRIRE (hero) ────────────────────────────
const words   = ['Développeur Web Junior', 'Étudiant en Informatique', 'Passionné de Code'];
const typedEl = document.getElementById('typed-text');

let wordIndex = 0;
let charIndex = 0;
let deleting  = false;

function typeWriter() {
  const word = words[wordIndex];

  if (!deleting) {
    typedEl.textContent = word.slice(0, ++charIndex);
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeWriter, 2000);
      return;
    }
  } else {
    typedEl.textContent = word.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeWriter, deleting ? 60 : 100);
}

typeWriter();

// ── FORMULAIRE DE CONTACT (mailto) ───────────────────────────
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !subject || !message) return;

  const body = encodeURIComponent(
    `Bonjour Joelson,\n\nMessage de : ${name}\nE-mail     : ${email}\n\n${message}\n\nCordialement,\n${name}`
  );

  window.location.href =
    `mailto:joelsonfred482@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

  // Confirmation visuelle
  const btn = contactForm.querySelector('button[type="submit"]');
  const orig = btn.innerHTML;
  btn.innerHTML = "<i class='bx bx-check'></i> Message ouvert dans votre messagerie !";
  btn.style.background = 'var(--success)';
  setTimeout(() => {
    btn.innerHTML = orig;
    btn.style.background = '';
    contactForm.reset();
  }, 3500);
});

// ── NAVIGATION FLUIDE pour les ancres ────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById('header').offsetHeight;
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: 'smooth'
    });
  });
});
// Fampitomboana ny sarin'ny projets rehefa kitihina
const projectImages = document.querySelectorAll("#projets img");
const imageModal = document.getElementById("imageModal");
const largeProjectImage = document.getElementById("largeProjectImage");
const closeImageModal = document.getElementById("closeImageModal");

projectImages.forEach((image) => {
  image.addEventListener("click", () => {
    largeProjectImage.src = image.src;
    largeProjectImage.alt = image.alt;

    imageModal.classList.add("active");
    imageModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeProjectImage() {
  imageModal.classList.remove("active");
  imageModal.setAttribute("aria-hidden", "true");
  largeProjectImage.src = "";
  document.body.style.overflow = "";
}

closeImageModal.addEventListener("click", closeProjectImage);

imageModal.addEventListener("click", (event) => {
  if (event.target === imageModal) {
    closeProjectImage();
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    imageModal.classList.contains("active")
  ) {
    closeProjectImage();
  }
});