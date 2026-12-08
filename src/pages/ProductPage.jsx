import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' руб.';
}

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
        if (isMounted) {
          setProduct(data);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        if (isMounted) {
          setError(err.message || 'Не удалось загрузить товар');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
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
      <section className="product-page">
        <h2>Загрузка товара...</h2>
      </section>
    );
  }

  if (error) {
    return (
      <section className="product-page">
        <h2>Не удалось загрузить товар</h2>
        <p className="product-page__error">{error}</p>
        <div className="product-page__actions">
          <button type="button" className="button-link" onClick={handleRetry}>
            Попробовать снова
          </button>
          <Link className="button-link button-link--secondary" to="/catalog">
            Вернуться в каталог
          </Link>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="product-page">
        <h2>Товар не найден</h2>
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
      {product.description && (
        <p className="product-page__description">{product.description}</p>
      )}
      <Link className="button-link" to="/catalog">
        Назад в каталог
      </Link>
    </section>
  );
}

export default ProductPage;
