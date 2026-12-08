// Валидация формы заявки.
// Возвращает объект ошибок: { name: '...', email: '...' }.
// Если объект пустой — форма валидна.

export function validateOrderForm(formData) {
  const errors = {};

  const name = formData.name.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();
  const comment = formData.comment.trim();

  if (name.length < 2) {
    errors.name = 'Укажите имя (минимум 2 символа).';
  }

  if (email === '') {
    errors.email = 'Укажите e-mail.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Укажите корректный e-mail.';
  }

  if (phone === '') {
    errors.phone = 'Укажите телефон.';
  } else if (!/^\+?[\d\s()-]{10,18}$/.test(phone)) {
    errors.phone = 'Телефон должен содержать 10–18 цифр и допустимые символы.';
  }

  if (comment !== '' && comment.length < 5) {
    errors.comment = 'Комментарий слишком короткий (минимум 5 символов).';
  }

  return errors;
}
