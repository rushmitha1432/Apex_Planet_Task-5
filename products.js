const products = [
  { 
    id: 1, 
    name: "Smartphone", 
    category: "electronics", 
    price: 29999, 
    rating: 4.5, 
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 2, 
    name: "Wireless Headphones", 
    category: "electronics", 
    price: 4999, 
    rating: 4.2, 
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 3, 
    name: "T-shirt", 
    category: "fashion", 
    price: 799, 
    rating: 4.1, 
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 4, 
    name: "Sofa Set", 
    category: "home", 
    price: 23999, 
    rating: 4.6, 
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 5, 
    name: "LED TV 42\"", 
    category: "electronics", 
    price: 34999, 
    rating: 4.7, 
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 6, 
    name: "Bluetooth Speaker", 
    category: "electronics", 
    price: 2499, 
    rating: 4.4, 
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 7, 
    name: "Leather Wallet", 
    category: "fashion", 
    price: 1299, 
    rating: 4.3, 
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 8, 
    name: "Bed Lamp", 
    category: "home", 
    price: 899, 
    rating: 4.2, 
    image: "https://images.unsplash.com/photo-1580477667995-2b94f01c9516?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 9, 
    name: "Kitchen Mixer", 
    category: "home", 
    price: 3199, 
    rating: 4.1, 
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
  }
];

// Render products on screen
function renderProducts(list) {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  if (list.length === 0) {
    productList.innerHTML = "<p class='no-products'>No products found. Try a different search.</p>";
    return;
  }

  list.forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.className = "product-card";
    productDiv.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        <span class="product-category">${product.category}</span>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">₹${product.price.toLocaleString()}</p>
        <div class="product-rating">
          <i class="fas fa-star"></i>
          <span>${product.rating}</span>
        </div>
        <div class="product-actions">
          <button class="action-btn add-to-cart" data-id="${product.id}">
            <i class="fas fa-cart-plus"></i>
            Add to Cart
          </button>
        </div>
      </div>
    `;
    productList.appendChild(productDiv);
  });

  // Add event listeners to the new Add to Cart buttons
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
      const productId = parseInt(this.getAttribute('data-id'));
      addToCart(productId);
    });
  });
}

// Add product to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  // Check if product is already in cart
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    cart.push({...product, quantity: 1});
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  
  // Show confirmation
  showNotification(`${product.name} added to cart!`);
}

// Show notification
function showNotification(message) {
  // Create notification element if it doesn't exist
  if (!document.querySelector('.notification')) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    document.body.appendChild(notification);
  }
  
  const notification = document.querySelector('.notification');
  notification.textContent = message;
  notification.classList.add('show');
  
  setTimeout(() => {
    notification.classList.remove('show');
  }, 2000);
}

// Filter + Sort logic
function applyFilters() {
  const searchInput = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const sortBy = document.getElementById("sortBy").value;

  let filtered = products.filter(product => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(searchInput) || 
                          product.category.toLowerCase().includes(searchInput);
    return matchesCategory && matchesSearch;
  });

  if (sortBy === "price") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  renderProducts(filtered);
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);

  document.getElementById("searchInput").addEventListener("input", applyFilters);
  document.getElementById("categoryFilter").addEventListener("change", applyFilters);
  document.getElementById("sortBy").addEventListener("change", applyFilters);
});