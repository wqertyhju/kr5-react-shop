import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import { getProductById } from '../api/productsApi.js';

function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    async function loadProduct() {
      setIsLoading(true);
      setError('');
      setProduct(null);
      try {
        const data = await getProductById(productId, controller.signal);
        if (isMounted) setProduct(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (isMounted) setError(err.message || 'Не удалось загрузить товар');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadProduct();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prev) => prev + 1);
  }

  if (isLoading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240, gap: 2 }}>
        <CircularProgress />
        <Typography>Загрузка товара...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Stack spacing={2}>
        <Alert severity="error">Не удалось загрузить товар: {error}</Alert>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={handleRetry}>
            Попробовать снова
          </Button>
          <Button component={Link} to="/catalog" variant="outlined">
            Вернуться в каталог
          </Button>
        </Stack>
      </Stack>
    );
  }

  if (!product) {
    return (
      <Stack spacing={2}>
        <Alert severity="warning">Товар не найден</Alert>
        <Button component={Link} to="/catalog" variant="contained">
          Вернуться в каталог
        </Button>
      </Stack>
    );
  }

  return (
    <Stack spacing={2}>
      <Button component={Link} to="/catalog" variant="text">
        ← Назад в каталог
      </Button>

      <Card sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '360px 1fr' } }}>
        <CardContent>
          <Typography variant="h4" component="h2" gutterBottom>
            {product.title}
          </Typography>

          {product.description && (
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {product.description}
            </Typography>
          )}

          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
            <Chip label={product.category} variant="outlined" />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
            {typeof product.rating === 'number' && (
              <Chip label={`Рейтинг ${product.rating}`} color="secondary" variant="outlined" />
            )}
          </Stack>

          <Typography variant="h5" component="p" sx={{ mb: 2 }}>
            {product.price.toLocaleString('ru-RU')} руб.
          </Typography>

          <Button component={Link} to="/order" variant="contained">
            Оставить заявку
          </Button>
        </CardContent>
      </Card>
    </Stack>
  );
}

export default ProductPage;
