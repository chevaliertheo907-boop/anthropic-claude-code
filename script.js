/* ===== NAV SCROLL ===== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===== PARTICLES ===== */
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 45;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: ${Math.random() * 20}%;
      --dur: ${6 + Math.random() * 10}s;
      --delay: ${Math.random() * 8}s;
      --op: ${0.2 + Math.random() * 0.5};
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
    `;
    container.appendChild(p);
  }
})();

/* ===== REVEAL ON SCROLL ===== */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function addRevealClass(selector, delay = 0) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.transitionDelay = `${delay + i * 0.1}s`;
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Inject base reveal styles
const style = document.createElement('style');
style.textContent = `
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);

addRevealClass('.story__eyebrow, .story__heading, .story__body, .story__detail');
addRevealClass('.notes__tier', 0.05);
addRevealClass('.product-card', 0.05);
addRevealClass('blockquote, cite');
addRevealClass('.contact__inner > *', 0.08);

/* ===== NEWSLETTER FORM ===== */
function handleSubmit(event) {
  event.preventDefault();
  const msg = document.getElementById('form-msg');
  msg.textContent = 'Merci ! Vous êtes désormais membre de l\'univers THÉO.';
  event.target.reset();
  setTimeout(() => { msg.textContent = ''; }, 5000);
}

/* ===== SMOOTH ANCHOR SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
