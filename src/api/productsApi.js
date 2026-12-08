const PRODUCTS_URL = '/products.json';

// Универсальная функция запроса JSON.
async function requestJson(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  return response.json();
}

// Загрузка списка товаров.
export async function getProducts(signal) {
  const data = await requestJson(PRODUCTS_URL, { signal });
  return Array.isArray(data) ? data : [];
}

// Загрузка одного товара по id.
// Пока отдельного endpoint нет — загружаем список и ищем по id.
export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  const numericId = Number(productId);
  const product = products.find((item) => item.id === numericId);

  if (!product) {
    throw new Error('Товар не найден');
  }

  return product;
}
