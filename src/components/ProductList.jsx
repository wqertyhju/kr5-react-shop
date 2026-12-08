import ProductCard from './ProductCard.jsx';

function ProductList({ products, onAdd }) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}

export default ProductList;
