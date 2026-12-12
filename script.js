const menu = document.querySelector('#menu-toggle');
const links = document.querySelector('#nav-links');
function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
document.addEventListener('click', event => {
  if (event.target !== menu) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const sections = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const link = links.querySelector('a[href="#' + entry.target.id + '"]');
    link?.classList.toggle('active', entry.isIntersecting);
  }
}, {rootMargin: '-20% 0px -75% 0px'});
document.querySelectorAll('section').forEach(section => sections.observe(section));

const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      reveal.unobserve(entry.target);
    }
  }
});
document.querySelectorAll('article,.card,#tools,#fun,.portrait').forEach(item => reveal.observe(item));

const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  for (const option of filters.children) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  const type = button.textContent;
  document.querySelectorAll('[data-type]').forEach(card => {
    card.hidden = type !== 'All' && type !== card.dataset.type;
  });
});

// A quiet pentatonic chime, synthesized locally after the first click.
const sound = document.querySelector('#sound');
let context, timer, step = 0;
function chime() {
  const note = context.createOscillator();
  const envelope = context.createGain();
  const now = context.currentTime;
  note.frequency.value = [392, 587.33, 659.25, 493.88, 293.66, 440, 587.33, 392][step++ % 8];
  envelope.gain.setValueAtTime(0, now);
  envelope.gain.linearRampToValueAtTime(0.045, now + 0.15);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
  note.connect(envelope).connect(context.destination);
  note.start(now);
  note.stop(now + 3.6);
}
function toggleSound() {
  if (context) {
    clearInterval(timer);
    context.close();
    context = null;
  } else {
    context = new AudioContext();
    context.resume();
    chime();
    timer = setInterval(chime, 1600);
  }
  sound.setAttribute('aria-pressed', String(!!context));
  sound.querySelector('span').textContent = context ? 'Sound on' : 'Sound off';
}
sound.hidden = !window.AudioContext;
sound.addEventListener('click', toggleSound);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && context) toggleSound();
});
