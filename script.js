const sparkleField = document.querySelector('.sparkle-field');
const surpriseBtn = document.getElementById('surpriseBtn');
const messageCard = document.getElementById('messageCard');
const toast = document.getElementById('toast');

// Tiny glowing stars in the background
for (let i = 0; i < 48; i++) {
  const star = document.createElement('span');
  star.className = 'sparkle';
  star.textContent = Math.random() > 0.5 ? '✦' : '·';
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty('--duration', `${2 + Math.random() * 4}s`);
  star.style.animationDelay = `${Math.random() * 5}s`;
  star.style.fontSize = `${7 + Math.random() * 10}px`;
  sparkleField.appendChild(star);
}

function floatHeart() {
  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  heart.textContent = Math.random() > 0.5 ? '♥' : '♡';
  heart.style.left = `${5 + Math.random() * 90}%`;
  heart.style.fontSize = `${12 + Math.random() * 20}px`;
  heart.style.setProperty('--duration', `${4 + Math.random() * 3}s`);
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7500);
}

surpriseBtn.addEventListener('click', () => {
  messageCard.classList.add('show');
  messageCard.setAttribute('aria-hidden', 'false');
  messageCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  for (let i = 0; i < 24; i++) setTimeout(floatHeart, i * 90);

  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
  surpriseBtn.innerHTML = '<span>Your surprise is open</span><b>♥</b>';
  surpriseBtn.disabled = true;
  surpriseBtn.style.opacity = '.8';
});

setInterval(floatHeart, 1800);
