import { products } from './data.js';
import { showCategories, showProducts } from './ui.js';

const search = document.querySelector('#search');
const category = document.querySelector('#category');
const sort = document.querySelector('#sort');
const catalog = document.querySelector('#catalog');

function updateCatalog() {
  const query = search.value.trim().toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(query) &&
    (category.value === '' || product.category === category.value)
  );
  filtered.sort((a, b) => sort.value === 'asc' ? a.price - b.price : b.price - a.price);
  showProducts(catalog, filtered);
}

showCategories(category, products);
search.addEventListener('input', updateCatalog);
category.addEventListener('change', updateCatalog);
sort.addEventListener('change', updateCatalog);
updateCatalog();
