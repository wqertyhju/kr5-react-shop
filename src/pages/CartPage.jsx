import { Alert, Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <Paper elevation={2} sx={{ p: 4 }}>
      <Stack spacing={2}>
        <Typography variant="h4" component="h2">
          Корзина
        </Typography>
        <Alert severity="info">Корзина пока пуста. Добавьте товары из каталога.</Alert>
        <Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'flex-start' }}>
          Перейти в каталог
        </Button>
      </Stack>
    </Paper>
  );
}

export default CartPage;
