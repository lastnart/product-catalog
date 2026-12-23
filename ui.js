export function showCategories(select, products) {
  const categories = [...new Set(products.map(product => product.category))];
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    select.append(option);
  });
}

export function showProducts(container, products) {
  container.replaceChildren();
  if (products.length === 0) {
    container.textContent = 'Товары не найдены';
    return;
  }
  products.forEach(product => {
    const card = document.createElement('article');
    card.className = 'card';
    const name = document.createElement('h2');
    name.textContent = product.name;
    const category = document.createElement('p');
    category.textContent = product.category;
    const price = document.createElement('strong');
    price.textContent = `${product.price.toLocaleString('ru-RU')} ₽`;
    card.append(name, category, price);
    container.append(card);
  });
}
