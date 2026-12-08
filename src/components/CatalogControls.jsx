function CatalogControls({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortType,
  onSortChange,
  categories,
}) {
  return (
    <div className="catalog-controls">
      <div className="catalog-controls__field">
        <label htmlFor="catalog-search">Поиск по названию</label>
        <input
          id="catalog-search"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Например: чайник"
        />
      </div>

      <div className="catalog-controls__field">
        <label htmlFor="catalog-category">Категория</label>
        <select
          id="catalog-category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Все категории</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="catalog-controls__field">
        <label htmlFor="catalog-sort">Сортировка</label>
        <select
          id="catalog-sort"
          value={sortType}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="title-asc">Название: А–Я</option>
        </select>
      </div>
    </div>
  );
}

export default CatalogControls;
