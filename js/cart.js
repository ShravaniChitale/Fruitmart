// Initialize cart from localStorage or empty object
let cart = JSON.parse(localStorage.getItem('cart')) || {};

// ✅ Function to add an item to the cart
function addToCart(productName, price) {
  if (cart[productName]) {
    cart[productName].quantity += 1;
  } else {
    cart[productName] = { price: price, quantity: 1 };
  }

  saveCart();
  updateCartDisplay();
}

// ✅ Function to save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ✅ Function to change quantity
function changeQuantity(name, change) {
  if (cart[name]) {
    cart[name].quantity += change;
    if (cart[name].quantity <= 0) {
      delete cart[name];
    }
    saveCart();
    updateCartDisplay();
  }
}

// ✅ Function to remove item from cart
function removeFromCart(name) {
  delete cart[name];
  saveCart();
  updateCartDisplay();
}

// ✅ Function to calculate and display cart contents
function updateCartDisplay() {
  const cartDiv = document.getElementById('cart-contents');
  if (!cartDiv) return; // Prevent errors on pages without #cart-contents

  cartDiv.innerHTML = ''; // Clear previous contents

  if (Object.keys(cart).length === 0) {
    cartDiv.textContent = 'Your cart is empty.';
    localStorage.removeItem('cartTotal');
    return;
  }

  let total = 0;
  const list = document.createElement('ul');
  list.className = 'cart-list';

  for (const [name, item] of Object.entries(cart)) {
    const li = document.createElement('li');
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    li.innerHTML = `
      <strong>${name}</strong> — $${item.price.toFixed(2)} × ${item.quantity} = 
      $${itemTotal.toFixed(2)}
      <button class="cart-btn" onclick="changeQuantity('${name}', 1)">+</button>
      <button class="cart-btn" onclick="changeQuantity('${name}', -1)">-</button>
      <button class="cart-btn remove" onclick="removeFromCart('${name}')">Remove</button>
    `;

    list.appendChild(li);
  }

  // ✅ Save total in localStorage for checkout page
  localStorage.setItem('cartTotal', total.toFixed(2));

  cartDiv.appendChild(list);

  const totalDiv = document.createElement('div');
  totalDiv.className = 'cart-total';
  totalDiv.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
  cartDiv.appendChild(totalDiv);
}

// ✅ Run when page loads (only if #cart-contents exists)
document.addEventListener('DOMContentLoaded', updateCartDisplay);
