// ==========================================
// Portfolio Script — script.js
// ==========================================

// ---- Dark mode — doimiy ----
document.documentElement.setAttribute('data-theme', 'dark');



// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

// ---- Active nav link on scroll ----
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  let current = '';

  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ---- Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// ---- Mobile Services Dropdown ----
const mobileServicesToggle = document.getElementById('mobile-services-toggle');
const mobileServicesMenu = document.getElementById('mobile-services-menu');

if (mobileServicesToggle && mobileServicesMenu) {
  mobileServicesToggle.addEventListener('click', (e) => {
    e.preventDefault();
    mobileServicesMenu.classList.toggle('open');
    const arrow = mobileServicesToggle.querySelector('.arrow');
    if (arrow) {
      arrow.style.transform = mobileServicesMenu.classList.contains('open')
        ? 'rotate(180deg)' : 'rotate(0deg)';
    }
  });
}

document.querySelectorAll('#mobile-menu a:not(.mobile-dropdown-toggle), .nav-links a:not(.dropdown-toggle)').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});


// ---- Scroll Reveal (Intersection Observer) ----
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
        // Animate skill bars when visible
        const fills = entry.target.querySelectorAll('.skill-fill');
        fills.forEach(fill => {
          fill.style.width = fill.getAttribute('data-width');
        });
      }, entry.target.dataset.delay || 0);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach((el, i) => {
  el.dataset.delay = (i % 4) * 80;
  revealObserver.observe(el);
});

// ---- Skill bars ----
document.querySelectorAll('.skill-fill').forEach(fill => {
  const w = fill.getAttribute('data-width');
  // Initially 0, will animate when revealed
  fill.style.width = '0';
});

// ---- Contact Form ----
const contactForm = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const origText = btn.innerHTML;
    btn.innerHTML = `<span>⏳</span> Yuborilmoqda...`;
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = origText;
      btn.disabled = false;
      formMsg.textContent = '✅ Xabaringiz yuborildi! Tez orada aloqaga chiqamiz.';
      contactForm.reset();
      setTimeout(() => { formMsg.textContent = ''; }, 5000);
    }, 1800);
  });
}

// ---- Typing effect for hero ----
const typedEl = document.getElementById('typed-text');
const roles = [
  'Full-stack Developer',
  'Telegram Bot Yaratuvchi',
  'REST API Muhandisi',
  'Django Dasturchisi',
];
let roleIdx = 0, charIdx = 0, isDeleting = false;

function typeRole() {
  if (!typedEl) return;
  const current = roles[roleIdx];
  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(typeRole, 2000);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, isDeleting ? 50 : 80);
}

typeRole();
