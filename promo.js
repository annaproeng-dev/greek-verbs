/* Promo activation is validated by the server; this page never creates payments. */
(() => {
  const form = document.getElementById('promoForm');
  if (!form) return;
  const input = document.getElementById('promoCode');
  const message = document.getElementById('promoMessage');
  const submit = form.querySelector('button[type="submit"]');
  const login = document.getElementById('promoLogin');
  const next = document.getElementById('promoContinue');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!input.value.trim()) { input.focus(); return; }
    submit.disabled = true;
    message.textContent = 'Проверяю промокод…';
    login.hidden = true;
    next.hidden = true;
    try {
      const response = await fetch('/api/auth?action=redeem_promo', {
        method: 'POST', credentials: 'same-origin',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({code: input.value.trim()})
      });
      const result = await response.json();
      if (response.ok) {
        message.textContent = 'Промокод активирован! Доступ к Plus открыт до 31 декабря 2026 года включительно: 300 учебных заданий в день. Оплата и карта не нужны. Прогресс сохранится после окончания доступа.';
        next.hidden = false;
      } else if (result.error === 'authentication_required') {
        message.textContent = 'Сначала войди или зарегистрируйся. Затем вернись сюда и примени промокод.';
        login.hidden = false;
      } else {
        message.textContent = result.error === 'promo_expired' ? 'Срок действия промокода закончился.' : result.error === 'invalid_promo' ? 'Промокод не найден. Проверь написание и попробуй снова.' : 'Не удалось активировать промокод. Попробуй ещё раз.';
      }
    } catch {
      message.textContent = 'Не удалось связаться с сервером. Проверь соединение и попробуй ещё раз.';
    } finally { submit.disabled = false; }
  });
})();
