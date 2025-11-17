/* ============================
   JavaScript interaktif
   File: script.js
   ============================ */

/* ----- Helper ----- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* ===== THEME TOGGLE ===== */
const themeToggle = $('#themeToggle');
function applyTheme(theme){
  if(theme === 'light') document.body.classList.add('light');
  else document.body.classList.remove('light');
  themeToggle.textContent = theme === 'light' ? 'Dark' : 'Light';
}
let savedTheme = localStorage.getItem('site-theme') || 'dark';
applyTheme(savedTheme);
themeToggle.addEventListener('click', () => {
  const cur = document.body.classList.contains('light') ? 'light' : 'dark';
  const next = cur === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('site-theme', next);
});

/* ===== NAV MOBILE ===== */
const menuToggle = $('#menuToggle');
menuToggle && menuToggle.addEventListener('click', () => {
  const nav = $('#navLinks');
  if(nav.style.display === 'block'){ nav.style.display = ''; }
  else nav.style.display = 'block';
});

/* ===== TYPING EFFECT HERO ===== */
const typingEl = document.querySelector('.typing');
const typingTexts = ['Web Developer', 'UI/UX Enthusiast', 'Front-end & Designer', 'Pelajar SMK Wikrama'];
let tIndex = 0, charIndex = 0, forward = true;
function typeLoop(){
  if(!typingEl) return;
  const text = typingTexts[tIndex];
  if(forward){
    charIndex++;
    if(charIndex > text.length){ forward=false; setTimeout(typeLoop,800); return; }
  } else {
    charIndex--;
    if(charIndex === 0){ forward=true; tIndex=(tIndex+1)%typingTexts.length; setTimeout(typeLoop,400); return; }
  }
  typingEl.textContent = text.slice(0,charIndex);
  setTimeout(typeLoop, 120);
}
typeLoop();

/* ===== SKILL BAR ANIMATION WHEN VISIBLE ===== */
const skillFills = $$('.skill-fill');
function animateSkills(){
  skillFills.forEach(el => {
    const p = el.getAttribute('data-percent') || '0';
    el.style.width = p + '%';
  });
}
window.addEventListener('load', animateSkills);

/* ===== FADE IN ON SCROLL FOR SECTIONS ===== */
const fadeEls = $$('.section, .card, .portfolio-item, .project, .cert-card, .blog-post, .gallery-item');
function revealOnScroll(){
  fadeEls.forEach(el => {
    const r = el.getBoundingClientRect();
    if(r.top < window.innerHeight - 60){
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
      el.style.transition = 'all 0.8s ease';
    } else {
      el.style.opacity = 0;
      el.style.transform = 'translateY(20px)';
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* ===== PORTFOLIO FILTER ===== */
const filterBtns = $$('.filter-btn');
const portfolioGrid = $('#portfolioGrid');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    const items = $$('.portfolio-item');
    items.forEach(it => {
      if(filter === 'all' || it.dataset.category === filter) it.style.display = '';
      else it.style.display = 'none';
    });
  });
});

/* ===== CONTACT FORM (VALIDATION DEMO) ===== */
const contactForm = $('#contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    if(!name || !email || !message){
      alert('Mohon lengkapi nama, email, dan pesan.');
      return;
    }
    // Simulasi "kirim"
    alert('Terima kasih, pesan kamu sudah tercatat! (Demo)');
    contactForm.reset();
  });
}

/* ===== SIMPLE LIGHTBOX FOR GALLERY (DEMO) ===== */
const galleryItems = $$('.gallery-item img');
galleryItems.forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.style.position='fixed';
    overlay.style.inset=0;
    overlay.style.background='rgba(0,0,0,0.85)';
    overlay.style.display='flex';
    overlay.style.alignItems='center';
    overlay.style.justifyContent='center';
    overlay.style.zIndex=9999;
    const big = document.createElement('img');
    big.src = img.src;
    big.style.maxWidth='90%';
    big.style.maxHeight='90%';
    big.style.borderRadius='8px';
    overlay.appendChild(big);
    overlay.addEventListener('click', ()=> overlay.remove());
    document.body.appendChild(overlay);
  });
});

/* ===== SMALL: Smooth scroll for anchor links ===== */
$$('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if(href.startsWith('#')){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile nav if open
      if(window.innerWidth < 980) $('#navLinks').style.display = '';
    }
  });
});

/* ===== Extra: Save contact fields to localStorage (small UX) ===== */
if(contactForm){
  const saveKey = 'contact-draft';
  // load
  try{
    const draft = JSON.parse(localStorage.getItem(saveKey) || '{}');
    if(draft.name) contactForm.name.value = draft.name;
    if(draft.email) contactForm.email.value = draft.email;
    if(draft.message) contactForm.message.value = draft.message;
  }catch(e){}
  // save on input
  contactForm.addEventListener('input', () => {
    const draft = {name: contactForm.name.value, email: contactForm.email.value, message: contactForm.message.value};
    localStorage.setItem(saveKey, JSON.stringify(draft));
  });
}

/* End of script.js */
