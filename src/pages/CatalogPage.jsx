import { useEffect, useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import { getProducts } from '../api/productsApi.js';
import { getPreparedProducts, getCategories } from '../utils/productUtils.js';

const ADDED_COUNT_KEY = 'kr5-added-count';

function loadAddedCount() {
  try {
    const raw = localStorage.getItem(ADDED_COUNT_KEY);
    const parsed = raw === null ? 0 : Number(raw);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch (error) {
    return 0;
  }
}

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(loadAddedCount);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    async function loadProducts() {
      setIsLoading(true);
      setError('');

      try {
        const data = await getProducts(controller.signal);
        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        if (isMounted) {
          setError(err.message || 'Не удалось загрузить товары');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [reloadKey]);

  useEffect(() => {
    localStorage.setItem(ADDED_COUNT_KEY, String(addedCount));
  }, [addedCount]);

  function handleRetry() {
    setReloadKey((prev) => prev + 1);
  }

  function handleAddProduct() {
    setAddedCount((prev) => prev + 1);
  }

  const categories = getCategories(products);
  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  return (
    <section className="catalog-page">
      <h2>Каталог товаров</h2>

      {isLoading && (
        <p className="catalog-page__status" role="status">
          Загрузка товаров...
        </p>
      )}

      {!isLoading && error && (
        <div className="catalog-page__error" role="alert">
          <p>Ошибка: {error}</p>
          <button type="button" className="button-link" onClick={handleRetry}>
            Попробовать снова
          </button>
        </div>
      )}

      {!isLoading && !error && (
        <>
          <p className="catalog-page__count">
            Найдено товаров: {visibleProducts.length} | Добавлено: {addedCount}
          </p>

          <CatalogControls
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortType={sortType}
            onSortChange={setSortType}
            categories={categories}
          />

          {visibleProducts.length === 0 ? (
            <p className="catalog-page__empty">
              Товары не найдены. Измените поиск или фильтр.
            </p>
          ) : (
            <ProductList products={visibleProducts} onAdd={handleAddProduct} />
          )}
        </>
      )}
    </section>
  );
}

export default CatalogPage;
