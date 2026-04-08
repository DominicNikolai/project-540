const base = document.getElementById('base');
const clip = document.getElementById('clip');
const bg = document.getElementById('bg');
const feFlood = document.getElementById('feFlood');

let mouseHover = false;
let raf = null;
let j = 0;
let opacityValue = 1;
let opacityStop = false;

base.addEventListener('mouseenter', () => {
  mouseHover = true;
  opacityStop = false;
});

base.addEventListener('mouseleave', () => {
  mouseHover = false;
  setTimeout(() => {
    cancelAnimationFrame(raf);
    j = 0;
  }, 600);
});

clip.addEventListener('transitionstart', () => {
  if (!mouseHover) return;
  solidColorOpacity();
  raf = requestAnimationFrame(bgAnimate);
});

clip.addEventListener('transitionend', () => {
  if (mouseHover) return;
  opacityValue = 1;
  feFlood.setAttribute('flood-opacity', 1);
  opacityStop = true;
});

const bgAnimate = () => {
  j -= 0.2;
  if (j < -200) j = 0;
  bg.setAttribute('x', `${j}%`);
  raf = requestAnimationFrame(bgAnimate);
};

const solidColorOpacity = () => {
  opacityValue -= 0.015;
  if (opacityValue < 0 || opacityStop) return;
  feFlood.setAttribute('flood-opacity', opacityValue);
  requestAnimationFrame(solidColorOpacity);
};
