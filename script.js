// === NAVIGATION TOGGLE ===
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth"
      });
    }
    if (navLinks.classList.contains("open")) navLinks.classList.remove("open");
  });
});

// === YEAR AUTO UPDATE ===
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// === SCROLL ANIMATION (Fade-in) ===
const sections = document.querySelectorAll(".about, .skills, .projects, .contact");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  }, { threshold: 0.25 });
  sections.forEach(section => observer.observe(section));
}

// === CONTACT FORM (MAILTO) ===
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const subject = encodeURIComponent(`Pesan dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:your@email.com?subject=${subject}&body=${body}`;
  });
}

// === BUTTON & CARD GLOW EFFECT ===
const glowElements = document.querySelectorAll(".btn.primary, .project-card, .profile-card");
glowElements.forEach(el => {
  el.addEventListener("mousemove", e => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0,210,255,0.2), transparent 60%)`;
  });
  el.addEventListener("mouseleave", () => (el.style.background = ""));
});

// === HOBBY GALLERY ===
const hobbies = document.querySelectorAll('.hobby-item');
const gallery = document.getElementById('gallery');
const galleryTitle = document.getElementById('gallery-title');
const galleryImages = document.getElementById('gallery-images');

const hobbyImages = {
  desain: [
    'Leclerc Dukung Mesin V8 Kembali.png',
    'Screenshot from 2025-11-01 00-19-03.png',
    'Screenshot from 2025-11-01 00-19-33.png'
  ],
  foto: [
    '0c483108-b67f-4538-be17-2c3af781fab0.jpeg',
    '80c2bc44-ff9e-4196-921d-66a18788398d.jpeg',
    'aa2d868a-37bb-4f33-a315-eaf6e1f34073.jpeg'
  ],

 

};

hobbies.forEach(item => {
  item.addEventListener('click', () => {
    const type = item.dataset.gallery;
    const images = hobbyImages[type];

    // Tampilkan galeri
    gallery.classList.remove('hidden');
    galleryTitle.textContent = item.textContent;
    galleryImages.innerHTML = '';

    images.forEach(src => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = type;
      galleryImages.appendChild(img);
    });

    // Scroll otomatis ke galeri
    gallery.scrollIntoView({ behavior: 'smooth' });
  });
});
