import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products.js';

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' руб.';
}

function ProductPage() {
  const { productId } = useParams();
  const numericId = Number(productId);
  const product = products.find((item) => item.id === numericId);

  if (!product) {
    return (
      <section className="product-page">
        <h2>Товар не найден</h2>
        <p>Товар с id {productId} отсутствует в каталоге.</p>
        <Link className="button-link" to="/catalog">
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="product-page">
      <h2>{product.title}</h2>
      <p className="product-page__category">Категория: {product.category}</p>
      <p className="product-page__price">Цена: {formatPrice(product.price)}</p>
      <p className="product-page__availability">
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>
      <Link className="button-link" to="/catalog">
        Назад в каталог
      </Link>
    </section>
  );
}

export default ProductPage;
