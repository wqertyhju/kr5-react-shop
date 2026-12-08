import { useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import { products as initialProducts } from '../data/products.js';
import { getPreparedProducts, getCategories } from '../utils/productUtils.js';

function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(0);

  const categories = getCategories(initialProducts);
  const visibleProducts = getPreparedProducts(
    initialProducts,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleAddProduct() {
    setAddedCount((prevCount) => prevCount + 1);
  }

  return (
    <section className="catalog-page">
      <h2>Каталог товаров</h2>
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
    </section>
  );
}

export default CatalogPage;
