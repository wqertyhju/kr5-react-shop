// Утилиты для каталога: поиск, фильтрация, сортировка.

export function getPreparedProducts(products, searchQuery, selectedCategory, sortType) {
  let result = [...products];

  // Поиск по названию (без учёта регистра).
  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (normalizedQuery !== '') {
    result = result.filter((product) =>
      product.title.toLowerCase().includes(normalizedQuery)
    );
  }

  // Фильтр по категории.
  if (selectedCategory !== 'all') {
    result = result.filter((product) => product.category === selectedCategory);
  }

  // Сортировка.
  if (sortType === 'price-asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (sortType === 'price-desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (sortType === 'title-asc') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  return result;
}

export function getCategories(products) {
  const unique = new Set(products.map((product) => product.category));
  return Array.from(unique);
}
