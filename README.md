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

## Практическое занятие №22: React Router и SPA-страницы

На этом занятии добавлена маршрутизация: приложение разделено на страницы, навигация работает без перезагрузки, реализована страница товара по динамическому параметру и страница 404.

### Что добавлено

- установлен `react-router-dom`;
- `BrowserRouter` оборачивает `<App />` в `src/main.jsx`;
- маршруты в `src/App.jsx`:
  - `/` → `HomePage`;
  - `/catalog` → `CatalogPage`;
  - `/catalog/:productId` → `ProductPage`;
  - `/order` → `OrderPage`;
  - `/cart` → `CartPage`;
  - `*` → `NotFoundPage`;
- созданы страницы:
  - `src/pages/HomePage.jsx` — приветствие + ссылки на каталог и заявку;
  - `src/pages/ProductPage.jsx` — получение `productId` через `useParams`, приведение к числу, поиск товара по `id`, обработка «Товар не найден»;
  - `src/pages/CartPage.jsx` — заготовка корзины;
  - `src/pages/NotFoundPage.jsx` — 404 + ссылка на главную;
- `Header.jsx` — навигация через `NavLink` с активным классом `site-nav__link--active` (`end` для главной);
- `ProductCard.jsx` — название товара стало ссылкой `Link to={/catalog/${product.id}}`;
- стили для `.site-nav`, `.site-nav__link--active`, `.button-link`, `.not-found`, `.product-page` добавлены в `App.css`.

### Маршруты

| URL | Компонент | Назначение |
|---|---|---|
| `/` | `HomePage` | главная |
| `/catalog` | `CatalogPage` | каталог с поиском/фильтром/сортировкой |
| `/catalog/:productId` | `ProductPage` | страница товара по id |
| `/order` | `OrderPage` | форма заявки |
| `/cart` | `CartPage` | корзина (заготовка) |
| `*` | `NotFoundPage` | 404 |

### Ключевые моменты

- `Link` / `NavLink` вместо `<a href>` — навигация без перезагрузки страницы;
- `NavLink` даёт `isActive` для активного класса меню;
- `useParams` возвращает строки — `productId` приводится к числу через `Number(productId)`;
- `path="*"` ловит все несуществующие маршруты;
- маршрут `/catalog/:productId` готов к будущему API (`GET /api/products/:id`).

### Как проверить ПЗ №22

1. Открыть `http://localhost:5173/`.
2. Кликнуть «Перейти в каталог» → `/catalog` без перезагрузки.
3. Кликнуть по названию товара → `/catalog/1` (страница товара).
4. Открыть `/catalog/999` вручную → «Товар не найден».
5. Открыть `/unknown` → страница 404.
6. Проверить активный класс в шапке при переходах.


## Практическое занятие №23: API-слой, загрузка товаров, loading/error

На этом занятии товары перестали импортироваться напрямую из `src/data/products.js`. Данные перенесены в `public/products.json`, создан API-слой `src/api/productsApi.js`, загрузка выполняется асинхронно через `fetch()` с состояниями загрузки, ошибки и повторной загрузки.

### Что добавлено

- `public/products.json` — mock-источник данных (8 товаров);
- `src/api/productsApi.js`:
  - `requestJson(url, options)` — универсальный запрос с проверкой `response.ok`;
  - `getProducts(signal)` — загрузка списка товаров;
  - `getProductById(productId, signal)` — загрузка одного товара (пока через поиск в общем списке);
- `CatalogPage.jsx`:
  - состояния `products`, `isLoading`, `error`, `reloadKey`;
  - `useEffect` для загрузки при монтировании и при изменении `reloadKey`;
  - `AbortController` — отмена запроса при размонтировании;
  - обработка `AbortError` отдельно от реальных ошибок;
  - вывод «Загрузка товаров...»;
  - вывод ошибки и кнопка «Попробовать снова» (`handleRetry` → `setReloadKey`);
- `ProductPage.jsx`:
  - загрузка товара через `getProductById(productId, signal)`;
  - состояния `isLoading`, `error`, `reloadKey`;
  - обработка «Товар не найден» (404 внутри функции);
  - кнопки «Попробовать снова» и «Вернуться в каталог»;
- стили для `.catalog-page__status`, `.catalog-page__error`, `.product-page__error`, `.product-page__actions`, `.product-page__description` добавлены в `App.css`.

### API-слой: зачем

- Компоненты не знают, откуда приходят данные (файл, mock, backend).
- Если источник изменится на `/api/products`, правится только `productsApi.js`.
- Ошибки HTTP (`response.ok`), сетевые ошибки и отмена запроса обрабатываются в одном месте.

### AbortController

При размонтировании компонента или смене `reloadKey`/`productId` запрос отменяется через `controller.abort()`. В `catch` проверяется `err.name === 'AbortError'` — такие ошибки не показываются пользователю.

### Состояния интерфейса

| Состояние | Что видит пользователь |
|---|---|
| loading | «Загрузка товаров...» |
| error | «Ошибка: ...» + кнопка «Попробовать снова» |
| empty | «Товары не найдены. Измените поиск или фильтр.» |
| success | Список карточек / страница товара |

### Как проверить ПЗ №23

1. Открыть `http://localhost:5173/catalog` — сначала «Загрузка товаров...», потом 8 карточек.
2. DevTools → Network → запрос `/products.json` (200 OK).
3. Открыть `/catalog/3` — товар загружается через `getProductById`.
4. Открыть `/catalog/999` — «Товар не найден».
5. Временно переименовать `public/products.json` → обновить `/catalog` → «Ошибка: Ошибка HTTP: 404», кнопка «Попробовать снова». Вернуть файл.
6. DevTools → Console — ошибок нет.

## Практическая работа №24: Material UI

Тема: «React forms + Material UI: улучшение интерфейса, доступные формы, сообщения об ошибках и единый визуальный стиль приложения».

Выполнено:

- установлен `@mui/material`;
- установлены `@emotion/react`, `@emotion/styled`;
- установлены иконки `@mui/icons-material`;
- создана тема `src/theme/muiTheme.js` (`createTheme`, палитра, типографика, скругления, `MuiButton` overrides);
- приложение обёрнуто в `ThemeProvider` в `src/main.jsx`;
- подключён `CssBaseline`;
- `App.jsx` использует MUI `Container`;
- `Header` обновлён: `AppBar`, `Toolbar`, `Button`, `Badge`, `ShoppingCartIcon`;
- `ProductCard` обновлён: `Card`, `CardContent`, `CardActions`, `Typography`, `Chip`, `Button`;
- `ProductList` — адаптивная сетка через MUI `Box` (`display: grid`);
- `CatalogControls` обновлён: `TextField`, `FormControl`, `InputLabel`, `Select`, `MenuItem`;
- `FormField` переведён на `TextField` с `error` и `helperText`;
- `OrderPage`: `Paper`, `Stack`, `Button`, `Alert` для сообщения формы;
- `CatalogPage`: `Alert` для loading/error/empty, `Button` для повторной загрузки;
- `ProductPage`: `CircularProgress` при загрузке, `Alert` при ошибке, `Card` + `Chip` для товара;
- `HomePage`, `NotFoundPage`, `CartPage` — `Paper`/`Typography`/`Button`/`Alert`;
- React Router и API-слой (`productsApi.js`, `products.json`) сохранены.

### Использованные компоненты Material UI

`AppBar`, `Toolbar`, `Box`, `Stack`, `Paper`, `Container`, `Card`, `CardContent`, `CardActions`, `CardMedia`, `Typography`, `Button`, `Chip`, `TextField`, `FormControl`, `InputLabel`, `Select`, `MenuItem`, `Alert`, `CircularProgress`, `Badge`.

### Примечание

Material UI используется как слой интерфейсных компонентов. Логика (React Router, controlled-форма, API-слой, `localStorage`) остаётся в React-компонентах и утилитах.
