import { useEffect, useState } from 'react';
import FormField from '../components/FormField.jsx';
import { validateOrderForm } from '../utils/validateOrderForm.js';

const DRAFT_KEY = 'kr5-order-draft';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  comment: '',
};

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) {
      return emptyForm;
    }
    const parsed = JSON.parse(raw);
    return { ...emptyForm, ...parsed };
  } catch (error) {
    console.warn('OrderPage: не удалось прочитать черновик', error);
    return emptyForm;
  }
}

function OrderPage() {
  const [formData, setFormData] = useState(loadDraft);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  // Сохраняем черновик в localStorage при каждом изменении формы.
  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
  }, [formData]);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSuccessMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setSuccessMessage('');
      return;
    }

    setSuccessMessage('Заявка подготовлена к отправке (имитация).');
    setFormData(emptyForm);
    localStorage.removeItem(DRAFT_KEY);
    setIsSubmitted(false);
  }

  return (
    <section className="order-page">
      <h2>Оформление заявки</h2>
      <p className="order-page__hint">
        Заполните форму. Черновик сохраняется автоматически в localStorage.
      </p>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Имя *"
          name="name"
          value={formData.name}
          error={isSubmitted ? errors.name : ''}
          onChange={handleFieldChange}
        />

        <FormField
          label="E-mail *"
          name="email"
          type="email"
          value={formData.email}
          error={isSubmitted ? errors.email : ''}
          onChange={handleFieldChange}
        />

        <FormField
          label="Телефон *"
          name="phone"
          type="tel"
          value={formData.phone}
          error={isSubmitted ? errors.phone : ''}
          onChange={handleFieldChange}
        />

        <FormField
          label="Комментарий"
          name="comment"
          value={formData.comment}
          error={isSubmitted ? errors.comment : ''}
          onChange={handleFieldChange}
          isTextarea
        />

        <button type="submit" className="order-form__submit">
          Отправить заявку
        </button>

        {successMessage && (
          <p className="order-form__success" role="status">
            {successMessage}
          </p>
        )}
      </form>
    </section>
  );
}

export default OrderPage;
