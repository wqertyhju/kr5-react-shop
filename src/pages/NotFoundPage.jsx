import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="not-found">
      <h2>404 — Страница не найдена</h2>
      <p>Такой страницы не существует или она была перемещена.</p>
      <Link className="button-link" to="/">
        Вернуться на главную
      </Link>
    </section>
  );
}

export default NotFoundPage;
