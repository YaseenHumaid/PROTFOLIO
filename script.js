const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
  burger.querySelector('i').className =
    navMobile.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
});
navMobile.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navMobile.classList.remove('open');
    burger.querySelector('i').className = 'fas fa-bars';
  });
});

const phrases = [
  'Cyber Security Student',
  'Frontend Developer',
  'Python Developer',
  'Web Designer'
];
let pi = 0, ci = 0, deleting = false;
function type() {
  const el = document.querySelector('.typed-text');
  if (!el) return;
  const cur = phrases[pi];
  if (deleting) {
    el.textContent = cur.slice(0, --ci);
  } else {
    el.textContent = cur.slice(0, ++ci);
  }
  if (!deleting && ci === cur.length) {
    deleting = true;
    setTimeout(type, 1500);
    return;
  }
  if (deleting && ci === 0) {
    deleting = false;
    pi = (pi + 1) % phrases.length;
  }
  setTimeout(type, deleting ? 55 : 95);
}
type();

const aosEls = document.querySelectorAll('[data-aos]');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('aos-show');
  });
}, { threshold: 0.1 });
aosEls.forEach(el => obs.observe(el));

document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim() || 'Portfolio Contact';
  const message = document.getElementById('fmessage').value.trim();

  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  );
  const subj = encodeURIComponent(subject);
  const mailto = `mailto:yaseenhumaid21@gmail.com?subject=${subj}&body=${body}`;

  window.location.href = mailto;

  const btn = document.getElementById('sendBtn');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> Opening Mail...';
  btn.style.background = '#16a34a';
  setTimeout(() => {
    btn.innerHTML = orig;
    btn.style.background = '';
  }, 3000);
});
