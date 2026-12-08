import { useEffect, useState } from 'react';
import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import FormField from '../components/FormField.jsx';
import { validateOrderForm } from '../utils/validateOrderForm.js';

const DRAFT_KEY = 'kr5-order-draft';

const emptyForm = { name: '', email: '', phone: '', comment: '' };

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return emptyForm;
    const parsed = JSON.parse(raw);
    return { ...emptyForm, ...parsed };
  } catch {
    return emptyForm;
  }
}

function OrderPage() {
  const [formData, setFormData] = useState(loadDraft);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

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

  function handleClearDraft() {
    setFormData(emptyForm);
    setSuccessMessage('');
    setIsSubmitted(false);
    localStorage.removeItem(DRAFT_KEY);
  }

  return (
    <Paper component="section" elevation={2} sx={{ p: 3, display: 'grid', gap: 3 }}>
      <Box>
        <Typography variant="h5" component="h2" gutterBottom>
          Оформление заявки
        </Typography>
        <Typography color="text.secondary">
          Заполните форму. Данные сохраняются как черновик в браузере.
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 2 }}>
        <FormField
          label="Имя *"
          name="name"
          value={formData.name}
          error={isSubmitted ? errors.name : ''}
          onChange={handleFieldChange}
          placeholder="Введите имя"
        />
        <FormField
          label="E-mail *"
          name="email"
          type="email"
          value={formData.email}
          error={isSubmitted ? errors.email : ''}
          onChange={handleFieldChange}
          placeholder="example@mail.ru"
        />
        <FormField
          label="Телефон *"
          name="phone"
          type="tel"
          value={formData.phone}
          error={isSubmitted ? errors.phone : ''}
          onChange={handleFieldChange}
          placeholder="+7 999 000-00-00"
        />
        <FormField
          label="Комментарий"
          name="comment"
          value={formData.comment}
          error={isSubmitted ? errors.comment : ''}
          onChange={handleFieldChange}
          placeholder="Кратко опишите задачу"
          as="textarea"
        />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button variant="contained" type="submit">
            Отправить заявку
          </Button>
          <Button variant="outlined" type="button" onClick={handleClearDraft}>
            Очистить черновик
          </Button>
        </Stack>

        {successMessage && <Alert severity="success">{successMessage}</Alert>}
      </Box>
    </Paper>
  );
}

export default OrderPage;
