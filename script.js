// ===== Sticky header =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('toTop').classList.toggle('show', window.scrollY > 500);
});

// ===== Mobile menu =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.innerHTML = navMenu.classList.contains('open')
    ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
});
navMenu.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
  navMenu.classList.remove('open');
  hamburger.innerHTML = '<i class="bx bx-menu"></i>';
}));

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  const pos = window.scrollY + 120;
  sections.forEach(sec => {
    if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + sec.id));
    }
  });
});

// ===== Scroll reveal animations =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Animated counters =====
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target, target = +el.dataset.count;
    let cur = 0; const step = Math.max(1, Math.ceil(target / 70));
    const tick = () => { cur = Math.min(target, cur + step); el.textContent = cur.toLocaleString() + '+'; if (cur < target) requestAnimationFrame(tick); };
    tick(); counterObserver.unobserve(el);
  });
}, { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ===== Toast helper =====
const toast = document.getElementById('toast'), toastMsg = document.getElementById('toastMsg');
let toastTimer;
function showToast(msg) {
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== Form validation helper =====
function validate(form, rules) {
  let ok = true;
  rules.forEach(({ id, test }) => {
    const input = document.getElementById(id);
    const field = input.closest('.field');
    const valid = test(input.value.trim());
    field.classList.toggle('error', !valid);
    if (!valid) ok = false;
  });
  return ok;
}
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = v => /^[+]?[\d\s\-()]{7,}$/.test(v);

// ===== Application form =====
document.getElementById('applyForm').addEventListener('submit', e => {
  e.preventDefault();
  const ok = validate(e.target, [
    { id: 'fname',      test: v => v.length >= 2 },
    { id: 'lname',      test: v => v.length >= 2 },
    { id: 'aemail',     test: isEmail },
    { id: 'phone',      test: isPhone },
    { id: 'track',      test: v => v !== '' },
    { id: 'edu',        test: v => v !== '' },
    { id: 'motivation', test: v => v.length >= 20 },
  ]);
  if (ok) {
    document.getElementById('applySuccess').classList.add('show');
    showToast('Application submitted successfully!');
    e.target.reset();
    setTimeout(() => document.getElementById('applySuccess').classList.remove('show'), 6000);
  } else {
    showToast('Please fix the highlighted fields.');
  }
});

// ===== Contact form =====
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const ok = validate(e.target, [
    { id: 'cname',     test: v => v.length >= 2 },
    { id: 'cemail',    test: isEmail },
    { id: 'csubject',  test: v => v.length >= 3 },
    { id: 'cmessage',  test: v => v.length >= 10 },
  ]);
  if (ok) {
    document.getElementById('contactSuccess').classList.add('show');
    showToast('Message sent — talk soon!');
    e.target.reset();
    setTimeout(() => document.getElementById('contactSuccess').classList.remove('show'), 6000);
  } else {
    showToast('Please fix the highlighted fields.');
  }
});

// ===== Newsletter =====
document.getElementById('newsForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('nemail');
  if (isEmail(input.value.trim())) {
    showToast('Subscribed! Welcome to the newsletter.');
    input.value = '';
  } else {
    showToast('Please enter a valid email.');
  }
});

// ===== Back to top =====
document.getElementById('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));