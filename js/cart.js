/*document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("cart-container");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
    return;
  }

  let total = 0;

  const table = document.createElement("table");
  table.innerHTML = `
    <tr>
      <th>Fruit</th>
      <th>Price</th>
      <th>Qty</th>
      <th>Subtotal</th>
      <th>Action</th>
    </tr>
  `;

  cart.forEach((item, index) => {
    const priceNumber = parseFloat(item.price.replace("$", ""));
    const subtotal = priceNumber * item.quantity;
    total += subtotal;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.price}</td>
      <td>${item.quantity}</td>
      <td>$${subtotal.toFixed(2)}</td>
      <td><button class="remove-btn" data-index="${index}">❌ Remove</button></td>
    `;
    table.appendChild(row);
  });

  const totalRow = document.createElement("tr");
  totalRow.innerHTML = `
    <td colspan="3"><strong>Total</strong></td>
    <td colspan="2"><strong>$${total.toFixed(2)}</strong></td>
  `;
  table.appendChild(totalRow);

  cartContainer.appendChild(table);

  // Clear cart button
  const clearBtn = document.createElement("button");
  clearBtn.innerText = "🧹 Clear Cart";
  clearBtn.classList.add("clear-cart-btn");
  cartContainer.appendChild(clearBtn);

  // Remove item from cart
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      location.reload(); // refresh to reflect changes
    });
  });

  // Clear entire cart
  clearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear the cart?")) {
      localStorage.removeItem("cart");
      location.reload();
    }
  });
});

// After clearBtn (inside cart.js)
const checkoutBtn = document.createElement("a");
checkoutBtn.href = "checkout.html";
checkoutBtn.innerText = "🛍️ Proceed to Checkout";
checkoutBtn.classList.add("checkout-btn");
cartContainer.appendChild(checkoutBtn);
*//*
let cart = [];

function addToCart(productName, price) {
  const existingItem = cart.find(item => item.name === productName);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name: productName, price: price, quantity: 1 });
  }

  updateCartDisplay();
}

function updateCartDisplay() {
  const cartDiv = document.getElementById('cart-contents');

  if (cart.length === 0) {
    cartDiv.innerHTML = "Your cart is empty.";
    return;
  }

  let html = '<h3>Your Cart:</h3><ul>';
  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    html += `<li>${item.name} - $${item.price} × ${item.quantity} = $${itemTotal}</li>`;
  });

  html += `</ul><strong>Total: $${total}</strong>`;

  cartDiv.innerHTML = html;
}*//*

// Simple shopping cart functionality

// Initialize cart (load from localStorage if available)
let cart = JSON.parse(localStorage.getItem('cart')) || {};

// Function to add an item to the cart
function addToCart(productName, price) {
  if (cart[productName]) {
    cart[productName].quantity += 1;
  } else {
    cart[productName] = { price: price, quantity: 1 };
  }

  saveCart();
  updateCartDisplay();
}

// Function to save the cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to calculate and display the cart contents
function updateCartDisplay() {
  const cartDiv = document.getElementById('cart-contents');
  cartDiv.innerHTML = ''; // Clear previous contents

  if (Object.keys(cart).length === 0) {
    cartDiv.textContent = 'Your cart is empty.';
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

  cartDiv.appendChild(list);

  const totalDiv = document.createElement('div');
  totalDiv.className = 'cart-total';
  totalDiv.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
  cartDiv.appendChild(totalDiv);
}

// Function to change item quantity
function changeQuantity(name, change) {
  if (cart[name]) {
    cart[name].quantity += change;
    if (cart[name].quantity <= 0) delete cart[name];
    saveCart();
    updateCartDisplay();
  }
}

// Function to remove an item from the cart completely
function removeFromCart(name) {
  delete cart[name];
  saveCart();
  updateCartDisplay();
}

// On page load, display current cart contents
document.addEventListener('DOMContentLoaded', updateCartDisplay);

*/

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
