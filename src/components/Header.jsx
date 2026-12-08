import { NavLink } from 'react-router-dom';

function Header() {
  const linkClass = ({ isActive }) =>
    isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link';

  return (
    <header className="site-header">
      <h1>React Shop</h1>
      <p>Учебный интернет-магазин на React.</p>
      <nav className="site-nav">
        <NavLink to="/" className={linkClass} end>
          Главная
        </NavLink>
        <NavLink to="/catalog" className={linkClass}>
          Каталог
        </NavLink>
        <NavLink to="/order" className={linkClass}>
          Заявка
        </NavLink>
        <NavLink to="/cart" className={linkClass}>
          Корзина
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
