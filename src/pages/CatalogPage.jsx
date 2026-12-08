import { useEffect, useState } from 'react';
import { Alert, Box, Button, Typography } from '@mui/material';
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
  } catch {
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
        if (isMounted) setProducts(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (isMounted) setError(err.message || 'Не удалось загрузить товары');
      } finally {
        if (isMounted) setIsLoading(false);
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
  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType);

  return (
    <Box component="section" sx={{ mt: 4 }}>
      <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
        Каталог товаров
      </Typography>

      {isLoading && <Alert severity="info">Загрузка товаров...</Alert>}

      {!isLoading && error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={handleRetry}>
              Попробовать снова
            </Button>
          }
        >
          Ошибка: {error}
        </Alert>
      )}

      {!isLoading && !error && (
        <>
          <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
            Найдено товаров: {visibleProducts.length} | Добавлено: {addedCount}
          </Typography>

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
            <Alert severity="warning">Товары не найдены. Измените поиск или фильтр.</Alert>
          ) : (
            <ProductList products={visibleProducts} onAdd={handleAddProduct} />
          )}
        </>
      )}
    </Box>
  );
}

export default CatalogPage;
