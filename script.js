const orderForm = document.getElementById('orderForm');
const formMessage = document.getElementById('formMessage');
const designSelect = document.getElementById('design');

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
