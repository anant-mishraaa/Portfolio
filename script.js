
// ─── LOADER ───
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 2200);
});

// ─── NAV SCROLL ───
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// ─── REVEAL ON SCROLL ───
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // counter animation
      const num = e.target.querySelector('.impact-number');
      if (num && !num.dataset.counted) {
        num.dataset.counted = '1';
        const target = parseInt(num.dataset.target);
        const suffix = num.dataset.target.includes('+') ? '+' : '';
        if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
        let current = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          num.textContent = (num.dataset.prefix || '') + current + (num.dataset.suffix || '');
          if (current >= target) clearInterval(timer);
        }, 30);
      }
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal,.timeline-item').forEach(el => observer.observe(el));
document.querySelectorAll('.impact-item').forEach(el => observer.observe(el));

// ─── FLOATING LEAVES MOUSE REACTION ───
document.addEventListener('mousemove', e => {
  const leaves = document.querySelectorAll('.leaf');
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy;
  leaves.forEach((l, i) => {
    l.style.marginLeft = `${dx * (i + 1) * 5}px`;
  });
});

// ─── STARS in CONTACT ───
const starsEl = document.getElementById('starsContainer');
for (let i = 0; i < 80; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 2.5 + 0.5;
  s.style.cssText = `
    width:${size}px;height:${size}px;
    top:${Math.random()*100}%;left:${Math.random()*100}%;
    animation-duration:${2+Math.random()*3}s;
    animation-delay:${Math.random()*3}s;
  `;
  starsEl.appendChild(s);
}

// ─── PARALLAX HERO ───
window.addEventListener('scroll', () => {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const y = window.scrollY;
  const hero = document.getElementById('hero');
  if (hero) {
    hero.style.backgroundPositionY = `${y * 0.3}px`;
    document.querySelector('.sun').style.transform = `translateX(-50%) translateY(${y * 0.1}px)`;
    document.querySelector('.sun-rays').style.transform = `translateX(-50%) translateY(${y * 0.08}px)`;
    document.querySelector('.cityscape').style.transform = `translateY(${y * 0.05}px)`;
  }
});

// ─── GHIBLI EASTER EGG ───
let konamiBuffer = [];
const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
document.addEventListener('keydown', e => {
  konamiBuffer.push(e.key);
  if (konamiBuffer.length > 10) konamiBuffer.shift();
  if (konamiBuffer.join(',') === konamiCode.join(',')) {
    showEasterEgg();
  }
});
function showEasterEgg() {
  const egg = document.createElement('div');
  egg.style.cssText = `
    position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
    z-index:99999;background:rgba(0,0,0,0.85);color:white;
    padding:40px;border-radius:20px;text-align:center;font-family:serif;
    font-size:24px;animation:fadeUp 0.5s ease;
  `;
  egg.innerHTML = '🌿 Spirit of the Forest Found! 🌿<br><small style="font-size:14px;opacity:0.7;display:block;margin-top:10px">Anant the Marketer walks between worlds —<br>between data and dream.</small>';
  document.body.appendChild(egg);
  setTimeout(() => egg.remove(), 4000);
}

// ─── SMOOTH HOVER TILT on project cards ───
document.querySelectorAll('.project-card, .cert-card, .exp-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

const menu=document.getElementById('menu-toggle'), links=document.getElementById('nav-links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){closeMenu();menu.focus()}});
