# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
## Практическое занятие №20: состояние каталога (useState)

На этом занятии каталог стал интерактивным: поиск, фильтрация, сортировка и счётчик добавленных товаров реализованы через состояние React (`useState`).

### Что добавлено

- папки `src/pages/` и `src/utils/`;
- компонент `CatalogPage` — хранит состояние каталога и поднимает его для дочерних компонентов;
- компонент `CatalogControls` — контролируемые поля поиска, категории и сортировки;
- файл `src/utils/productUtils.js` с функциями:
  - `getPreparedProducts(products, searchQuery, selectedCategory, sortType)` — поиск + фильтр + сортировка;
  - `getCategories(products)` — уникальные категории для select;
- состояния в `CatalogPage`:
  - `searchQuery` — текст поиска;
  - `selectedCategory` — выбранная категория (`all` по умолчанию);
  - `sortType` — тип сортировки (`default`, `price-asc`, `price-desc`, `title-asc`);
  - `addedCount` — счётчик добавленных товаров;
- кнопка «Добавить» в `ProductCard` → `onAdd(product)` → `setAddedCount((prev) => prev + 1)`;
- вывод количества найденных товаров: «Найдено товаров: N | Добавлено: M»;
- пустое состояние каталога: «Товары не найдены. Измените поиск или фильтр.»;
- стили для `.catalog-controls`, `.catalog-page__count`, `.catalog-page__empty`, `.product-card__button`.

### Структура после ПЗ №20

```text
src/
├── components/
│   ├── CatalogControls.jsx
│   ├── Header.jsx
│   ├── ProductCard.jsx
│   └── ProductList.jsx
├── data/
│   └── products.js
├── pages/
│   └── CatalogPage.jsx
├── utils/
│   └── productUtils.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx

