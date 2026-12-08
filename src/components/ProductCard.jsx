import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Button,
  Stack,
} from '@mui/material';

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' руб.';
}

function ProductCard({ product, onAdd }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: 'wrap' }}>
          <Chip label={product.category} size="small" color="primary" variant="outlined" />
          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            size="small"
            color={product.isAvailable ? 'success' : 'error'}
          />
        </Stack>

        <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
          <Link to={`/catalog/${product.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
            {product.title}
          </Link>
        </Typography>

        <Typography variant="body1" sx={{ fontWeight: 700 }}>
          {formatPrice(product.price)}
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small" variant="contained" onClick={() => onAdd(product)}>
          Добавить
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
