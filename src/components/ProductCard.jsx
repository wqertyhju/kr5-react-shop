function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' руб.';
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__category">Категория: {product.category}</p>
      <p className="product-card__price">Цена: {formatPrice(product.price)}</p>
      <p className="product-card__availability">
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>
      <button
        type="button"
        className="product-card__button"
        onClick={() => onAdd(product)}
      >
        Добавить
      </button>
    </article>
  );
}

export default ProductCard;
