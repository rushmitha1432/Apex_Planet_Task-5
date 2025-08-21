const products = [
  { id: 1, name: 'Wireless Headphones', price: 59.99, img: 'images/1.jpg' },
  { id: 2, name: 'Smart Watch', price: 89.99, img: 'images/2.jpg' },
  { id: 3, name: 'Bluetooth Speaker', price: 39.99, img: 'images/3.jpg' },
];

const cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if(countEl) countEl.textContent = cart.length;
}

function addToCart(id) {
  const prod = products.find(p => p.id === id);
  cart.push(prod);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${prod.name} added!`);
}

window.onload = () => {
  updateCartCount();
  const container = document.querySelector('.products');
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <div class="price">$${p.price.toFixed(2)}</div>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(card);
  });
};
