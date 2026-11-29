const orderForm = document.getElementById('orderForm');
const formMessage = document.getElementById('formMessage');
const designSelect = document.getElementById('design');
const keyboardScene = document.querySelector('.keyboard-scene');
const keyboardTilt = document.querySelector('.keyboard-tilt');
const keyboardAssembly = document.querySelector('.keyboard-assembly');

let isSpinning = false;

if (keyboardScene && keyboardTilt && keyboardAssembly) {
  keyboardScene.addEventListener('mouseenter', () => {
    if (isSpinning || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    isSpinning = true;
    keyboardAssembly.classList.add('is-spinning');
  });

  keyboardAssembly.addEventListener('animationend', (event) => {
    if (event.target !== keyboardAssembly) return;

    keyboardAssembly.classList.remove('is-spinning');
    isSpinning = false;
  });

  keyboardScene.addEventListener('pointermove', (event) => {
    const bounds = keyboardScene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    keyboardTilt.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
  });

  keyboardScene.addEventListener('pointerleave', () => {
    keyboardTilt.style.transform = '';
  });
}

for (const key of document.querySelectorAll('.keyboard-hero .key-row i')) {
  key.addEventListener('click', () => {
    key.classList.remove('key-flash');
    void key.offsetWidth;
    key.classList.add('key-flash');
  });

  key.addEventListener('animationend', (event) => {
    if (event.animationName === 'key-glow') key.classList.remove('key-flash');
  });
}

for (const button of document.querySelectorAll('.choose-design')) {
  button.addEventListener('click', () => {
    designSelect.value = button.dataset.design;
    formMessage.classList.remove('error');
    formMessage.textContent = `Понравился вариант «${designSelect.value}»? Оставь контакты — обсудим детали.`;
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('customerName').focus({ preventScroll: true });
  });
}

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const telegram = document.getElementById('telegram').value.trim().replace(/^@+/, '');

  if (!name || !telegram) {
    formMessage.textContent = 'Проверь имя и Telegram — без них не получится связаться.';
    formMessage.classList.add('error');
    return;
  }

  formMessage.classList.remove('error');
  formMessage.textContent = `Спасибо, ${name}! Это демо-форма: заявка пока не отправлена.`;
});
