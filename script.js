// HERO SLIDER WITH GSAP FADE
window.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero-slide');
  let cur = 0;
  function gotoSlide(idx) {
    slides.forEach((s, i) => {
      if(i === idx) {
        gsap.to(s, { opacity: 1, duration: 1, onStart:()=>s.classList.add('active') });
      } else {
        gsap.to(s, { opacity: 0, duration: 1, onComplete:()=>s.classList.remove('active') });
      }
    });
  }
  if (slides.length > 1) {
    setInterval(() => {
      cur = (cur + 1) % slides.length;
      gotoSlide(cur);
    }, 5000);
  }
  // Make sure first slide is visible
  gotoSlide(0);

  // GSAP INTRO + SCROLL ANIMATIONS
  gsap.from(".hero-title", {
    opacity: 0, y: 60, duration: 1.2
  });
  gsap.from(".hero-subtitle", {
    opacity: 0, y: 40, delay: 0.45, duration: 1.2
  });
  gsap.from(".btn", {
    opacity: 0, scale: 0.1, delay: 0.9, duration: 1
  });
  // ScrollTrigger service cards
  gsap.utils.toArray('.card').forEach(card => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 90%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 50,
      duration: 0.7
    });
  });
  // Projects
  gsap.utils.toArray('.project-card').forEach(card => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%"
      },
      opacity: 0, y: 40, duration: 0.6
    });
  });
  // Reviews
  gsap.from("#reviews h2", {
    scrollTrigger: "#reviews",
    opacity: 0, y: 36, duration: 0.7
  });
  // Contact
  gsap.from("#contact-form", {
    scrollTrigger: "#contact-form",
    y: 60, opacity: 0, duration: 0.8
  });
});

// NAVBAR SCROLL ACTIVE
const navLinks = document.querySelectorAll('nav ul li a');
window.addEventListener('scroll', () => {
  let fromTop = window.scrollY + 50;
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section && section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

// ----------------------
// REVIEWS (localStorage)
// ----------------------
const REVIEWS_KEY = 'buildwise_reviews';
function getReviews() {
  return JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]');
}
function setReviews(r) {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(r));
}
function displayReviews() {
  const reviews = getReviews().filter(r => r.status === 'approved');
  const container = document.getElementById('reviews-container');
  container.innerHTML = '';
  reviews.slice(-6).reverse().forEach(r => {
    let card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML = `<span class='reviewer'>${r.name}</span><p>${r.message}</p>`;
    container.appendChild(card);
  });
}
// Review Form Submission
const reviewForm = document.getElementById('review-form');
if (reviewForm) {
reviewForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('reviewer').value.trim();
  const message = document.getElementById('review-message').value.trim();
  if (!name || !message) return;
  const reviews = getReviews();
  reviews.push({ name, message, status: 'pending', created: Date.now() });
  setReviews(reviews);
  reviewForm.reset();
  alert('Thank you! Review submitted and pending approval.');
  displayReviews();
});
}
// Display reviews on page load
if (document.getElementById('reviews-container')) displayReviews();

// ----------------------
// CONTACT FORM (localStorage)
// ----------------------
const CONTACTS_KEY = 'buildwise_contacts';
function getContacts() {
  return JSON.parse(localStorage.getItem(CONTACTS_KEY) || '[]');
}
function setContacts(m) {
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(m));
}
const contactForm = document.getElementById('contact-form');
if (contactForm) {
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();
  if (!name || !email || !message) return;
  const contacts = getContacts();
  contacts.push({ name, email, message, created: Date.now() });
  setContacts(contacts);
  contactForm.reset();
  alert('Message sent! We will contact you soon.');
});
}
