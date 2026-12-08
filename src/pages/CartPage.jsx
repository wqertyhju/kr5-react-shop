import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <section className="cart-page">
      <h2>Корзина</h2>
      <p>Корзина пока пуста. Добавьте товары из каталога.</p>
      <Link className="button-link" to="/catalog">
        Перейти в каталог
      </Link>
    </section>
  );
}

export default CartPage;
