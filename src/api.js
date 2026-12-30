export const API_URL = 'http://localhost:5121/api';

// Получить список товаров из SQL Server (через C# Web API)
export async function fetchProductsFromApi() {
  const response = await fetch(`${API_URL}/products`);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return await response.json();
}

// Сохранить оформленный заказ в SQL Server (через C# Web API)
export async function createOrderInApi(orderData) {
  const response = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(orderData),
  });

  if (!response.ok) {
    throw new Error('Failed to save order');
  }
  return await response.json();
}
// 3. Получить историю всех заказов из SQL Server (через C# Web API)
export async function fetchOrdersFromApi() {
  const response = await fetch(`${API_URL}/orders`);
  if (!response.ok) {
    throw new Error('Failed to fetch orders');
  }
  return await response.json();
}
