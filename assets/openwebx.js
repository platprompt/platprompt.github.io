const controls = document.querySelector('.slide-controls');
const slides = controls.querySelectorAll('button');
controls.hidden = false;
slides.forEach(button => button.addEventListener('click', () => {
  slides.forEach(tab => {
    const active = tab === button;
    tab.setAttribute('aria-pressed', String(active));
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
}));
