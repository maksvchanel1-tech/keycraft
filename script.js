const orderForm = document.getElementById('orderForm');
const formMessage = document.getElementById('formMessage');
const designSelect = document.getElementById('design');
const switchChoice = document.getElementById('switchChoice');
const homePage = document.getElementById('homePage');
const switchesPage = document.getElementById('switches');
const switchesNavLink = document.querySelector('.switches-nav-link');
const switchSelection = document.getElementById('switchSelection');
const selectedSwitchText = document.getElementById('selectedSwitchText');
const keyboardScene = document.querySelector('.keyboard-scene');
const keyboardTilt = document.querySelector('.keyboard-tilt');
const keyboardAssembly = document.querySelector('.keyboard-assembly');
let isSpinning = false;

function openSwitches(event) {
  event?.preventDefault();
  homePage.hidden = true;
  switchesPage.hidden = false;
  switchesNavLink.classList.add('is-current');
  switchesNavLink.setAttribute('aria-current', 'page');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showHome(target = '#top') {
  switchesPage.hidden = true;
  homePage.hidden = false;
  switchesNavLink.classList.remove('is-current');
  switchesNavLink.removeAttribute('aria-current');
  requestAnimationFrame(() => {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

switchesNavLink.addEventListener('click', openSwitches);
document.querySelector('.tag-bottom').addEventListener('click', openSwitches);
switchesPage.querySelector('.back-to-home').addEventListener('click', (event) => {
  event.preventDefault();
  showHome('#top');
});
document.querySelectorAll('.site-header a[href="#top"], .site-header a[href="#designs"], .site-header a[href="#about"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (switchesPage.hidden) return;
    event.preventDefault();
    showHome(link.getAttribute('href'));
  });
});

document.querySelector('#goToOrder').addEventListener('click', () => {
  showHome('#order');
  formMessage.classList.remove('error');
  formMessage.textContent = switchChoice.value
    ? `Выбран свитч «${switchChoice.value}». Оставь контакты — обсудим конфигурацию.`
    : '';
});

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
  keyboardScene.addEventListener('pointerleave', () => { keyboardTilt.style.transform = ''; });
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

function selectCard(card) {
  const title = card.querySelector('.product-title h3');
  if (!title) return;
  designSelect.value = title.textContent.trim();
  document.querySelectorAll('.design-card').forEach((item) => item.classList.toggle('is-selected', item === card));
  formMessage.classList.remove('error');
  formMessage.textContent = `Понравился вариант «${designSelect.value}»? Оставь контакты — обсудим детали.`;
  document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('customerName').focus({ preventScroll: true });
}

for (const card of document.querySelectorAll('.design-card')) {
  card.addEventListener('click', () => selectCard(card));
  card.addEventListener('keydown', (event) => {
    if (event.target !== card || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    selectCard(card);
  });
}

designSelect.addEventListener('change', () => {
  document.querySelectorAll('.design-card').forEach((card) => {
    const title = card.querySelector('.product-title h3');
    card.classList.toggle('is-selected', title?.textContent.trim() === designSelect.value);
  });
});

function selectSwitch(card) {
  switchChoice.value = card.dataset.switch;
  document.querySelectorAll('.switch-card').forEach((item) => item.classList.toggle('is-selected', item === card));
  selectedSwitchText.textContent = `${card.dataset.switch} добавлен в конфигурацию`;
  switchSelection.hidden = false;
}

for (const card of document.querySelectorAll('.switch-card')) {
  card.addEventListener('click', () => selectSwitch(card));
  card.addEventListener('keydown', (event) => {
    if (event.target !== card || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    selectSwitch(card);
  });
}

for (const button of document.querySelectorAll('.filter-button')) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.switch-card').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.type !== filter;
    });
  });
}

switchChoice.addEventListener('change', () => {
  document.querySelectorAll('.switch-card').forEach((card) => {
    card.classList.toggle('is-selected', card.dataset.switch === switchChoice.value);
  });
});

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
  const chosenSwitch = switchChoice.value ? ` Свитч: ${switchChoice.value}.` : '';
  formMessage.textContent = `Спасибо, ${name}! Это демо-форма: заявка пока не отправлена.${chosenSwitch}`;
});
