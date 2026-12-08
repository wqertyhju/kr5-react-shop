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


## Практическое занятие №21: useEffect, controlled-форма и localStorage

На этом занятии добавлена форма заявки как controlled-компонент, базовая валидация и сохранение состояния в `localStorage`.

### Что добавлено

- `src/utils/validateOrderForm.js` — валидация формы (имя, e-mail, телефон, комментарий);
- `src/components/FormField.jsx` — переиспользуемый компонент поля формы (label + input/textarea + `aria-invalid` + `aria-describedby` + сообщение об ошибке);
- `src/pages/OrderPage.jsx` — controlled-форма заявки:
  - `formData` — объект состояния формы;
  - универсальный обработчик `handleFieldChange` через `event.target.name` и `[name]: value`;
  - `errors` вычисляются из `formData` как производное значение (`validateOrderForm`);
  - `isSubmitted` — показывать ошибки только после первой попытки отправки;
  - `successMessage` — сообщение «Заявка подготовлена к отправке (имитация).»;
  - `preventDefault()` при submit;
  - `useEffect` — сохранение черновика в `localStorage` при каждом изменении формы;
  - `useState(loadDraft)` — восстановление черновика из `localStorage` при инициализации;
  - после успешной отправки — `localStorage.removeItem` и очистка формы;
- `src/pages/CatalogPage.jsx` — `addedCount` сохраняется в `localStorage` (`kr5-added-count`) через `useEffect`;
- `src/App.jsx` — подключён `OrderPage` под каталогом;
- стили формы добавлены в `App.css`.

### useEffect: где используется и зачем

- `useEffect(..., [formData])` — синхронизация черновика формы с `localStorage` (`kr5-order-draft`);
- `useEffect(..., [addedCount])` — синхронизация счётчика добавленных товаров с `localStorage` (`kr5-added-count`).

`useEffect` **не используется** для вычисления `visibleProducts` и `errors` — это производные значения, они вычисляются прямо в рендере.

### localStorage

- `kr5-order-draft` — черновик формы заявки;
- `kr5-added-count` — счётчик добавленных товаров.

Чувствительные данные (пароли, токены) в `localStorage` не сохраняются.

### Как проверить ПЗ №21

1. Открыть `http://localhost:5173/`.
2. Каталог: нажать «Добавить» несколько раз → обновить страницу → счётчик сохранился.
3. Форма: отправить пустую → ошибки на странице, без перезагрузки.
4. Заполнить корректно → «Заявка подготовлена к отправке (имитация).».
5. Ввести частично, не отправлять → обновить страницу → данные восстановились из `localStorage`.
6. DevTools → Application → Local Storage — ключи `kr5-order-draft`, `kr5-added-count`.
