const cart = JSON.parse(localStorage.getItem('cart')) || [];

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(name, price, img) {
  cart.push({ name, price: parseFloat(price), img });
  saveCart();
  alert(`${name} added to cart.`);
}

// Handle "Add to cart" buttons (only runs if on index.html)
function setupAddToCartButtons() {
  const buttons = document.querySelectorAll('button');

  buttons.forEach(button => {
    if (button.innerText.toLowerCase().includes('add to cart')) {
      button.addEventListener('click', () => {
        const productDiv = button.closest('div');
        const name = productDiv.querySelector('h4')?.innerText.trim() || 'Unknown';
        const priceText = productDiv.querySelector('p')?.innerText.trim() || '0';
        const img = productDiv.querySelector('img')?.src || '';

        const price = parseFloat(priceText.replace(/[^\d.]/g, ''));

        addToCart(name, price, img);
      });
    }
  });
}

// Render cart (only runs if on cart.html)
function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  if (!cartItems || !cartTotal) return; // Not on cart.html

  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <img src="${item.img}" width="50" alt="">
      <strong>${item.name}</strong> - ${item.price} GEL
      <button onclick="removeItem(${index})">Remove</button>
    `;
    cartItems.appendChild(li);
    total += item.price;
  });

  cartTotal.textContent = total.toFixed(2);
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  cart.length = 0;
  saveCart();
  renderCart();
}

// Initialize depending on page
document.addEventListener('DOMContentLoaded', () => {
  setupAddToCartButtons();
  renderCart(); // Only runs if cart elements exist
});
