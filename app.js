const products = [
  { id: 1, name: "Solar Power Bank", price: 45, img: "https://via.placeholder.com/400x300?text=Solar+Bank" },
  { id: 2, name: "Bamboo Cutlery Set", price: 15, img: "https://via.placeholder.com/400x300?text=Bamboo+Cutlery" },
  { id: 3, name: "Recycled Backpack", price: 60, img: "https://via.placeholder.com/400x300?text=Recycled+Backpack" },
  { id: 4, name: "Reusable Coffee Cup", price: 20, img: "https://via.placeholder.com/400x300?text=Reusable+Cup" }
];

let cartCount = 0;

function renderProducts() {
  const grid = document.getElementById('product-grid');
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart()">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

window.addToCart = function() {
  cartCount++;
  document.getElementById('cart-count').innerText = cartCount;
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(reg => console.log('Service Worker registered', reg))
    .catch(err => console.log('Service Worker not registered', err));
}

renderProducts();
