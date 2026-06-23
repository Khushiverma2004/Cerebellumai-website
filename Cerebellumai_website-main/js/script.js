const loader = document.getElementById('loader');
const heroSlides = document.querySelectorAll('.hero-slide');
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
const teamTrack = document.querySelector('.team-track');
const teamControls = document.querySelectorAll('.slider-control');
const galleryTabs = document.querySelectorAll('.tab-btn');
let heroIndex = 0;

window.addEventListener('DOMContentLoaded', () => {
  if (loader) {
    setTimeout(() => {
      loader.style.transition = 'opacity 420ms ease';
      loader.style.opacity = '0';
      setTimeout(() => { loader.style.display = 'none'; }, 500);
    }, 1500);
  }
  heroSliderCycle();
  revealOnScroll();
});

function heroSliderCycle() {
  if (!heroSlides.length) return;
  heroSlides[heroIndex].classList.remove('active');
  heroIndex = (heroIndex + 1) % heroSlides.length;
  heroSlides[heroIndex].classList.add('active');
  setTimeout(heroSliderCycle, 6000);
}

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

teamControls.forEach(control => {
  control.addEventListener('click', () => {
    if (!teamTrack) return;
    const scrollAmount = teamTrack.offsetWidth / 2;
    if (control.dataset.target === 'next') {
      teamTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else {
      teamTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  });
});

galleryTabs.forEach(btn => {
  btn.addEventListener('click', () => {
    galleryTabs.forEach(item => item.classList.remove('active'));
    btn.classList.add('active');
    filterGallery(btn.dataset.target);
  });
});

function filterGallery(category) {
  const cards = document.querySelectorAll('.gallery-card');
  cards.forEach(card => {
    card.style.display = category === 'all' || card.dataset.category === category ? 'block' : 'none';
  });
}

function revealOnScroll() {
  const elements = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  elements.forEach(el => observer.observe(el));
}

// Simple lightbox for gallery images
function initLightbox() {
  const images = document.querySelectorAll('.gallery-card img');
  if (!images.length) return;
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(2,6,14,0.85);z-index:9999;padding:20px;';
  const img = document.createElement('img');
  img.style.maxWidth = '96%';
  img.style.maxHeight = '92%';
  img.style.borderRadius = '12px';
  overlay.appendChild(img);
  document.body.appendChild(overlay);

  images.forEach(g => {
    g.style.cursor = 'zoom-in';
    g.addEventListener('click', () => {
      img.src = g.src;
      overlay.style.display = 'flex';
    });
  });

  overlay.addEventListener('click', () => overlay.style.display = 'none');
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') overlay.style.display = 'none'; });
}

initLightbox();
