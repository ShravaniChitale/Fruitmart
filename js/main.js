/*function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

document.addEventListener("DOMContentLoaded", () => {
  const buyBtn = document.querySelector(".buy button");
  if (buyBtn) {
    buyBtn.addEventListener("click", () => {
      alert("Thank you for shopping with FruitMart 🍎🍌!");
    });
  }
});


let cartCount = 0;

function addToCart(fruitName) {
  cartCount++;
  alert(`${fruitName} added to cart! Total items: ${cartCount}`);
}*/
// Handle Add to Cart
// Sample cart data — in real app, this would come from storage/backend
let cart = [
  { id: 1, name: "Strawberry", price: 3.5, quantity: 2, img: "images/strawberry.jpg" },
  { id: 2, name: "Apple", price: 2.0, quantity: 3, img: "images/apple.jpg" },
  { id: 3, name: "Banana", price: 1.2, quantity: 5, img: "images/banana.jpg" }
];

// Reference to cart table body and total
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

// Function to render the cart
function renderCart() {
  cartItemsContainer.innerHTML = ""; // clear

  cart.forEach(item => {
    const subtotal = (item.price * item.quantity).toFixed(2);
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td class="cart-product">
        <img src="${item.img}" alt="${item.name}" class="cart-img" />
        <span>${item.name}</span>
      </td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <button class="qty-btn" onclick="decrementQty(${item.id})">-</button>
        <span class="qty-value">${item.quantity}</span>
        <button class="qty-btn" onclick="incrementQty(${item.id})">+</button>
      </td>
      <td>$${subtotal}</td>
      <td><button class="remove-btn" onclick="removeItem(${item.id})">×</button></td>
    `;

    cartItemsContainer.appendChild(tr);
  });

  updateTotal();
}

// Update total price
function updateTotal() {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  cartTotalEl.textContent = total.toFixed(2);
}

// Increment quantity
function incrementQty(id) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity++;
    renderCart();
  }
}

// Decrement quantity
function decrementQty(id) {
  const item = cart.find(i => i.id === id);
  if (item && item.quantity > 1) {
    item.quantity--;
    renderCart();
  }
}

// Remove item
function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

// Initial render
renderCart();

//CART COLUMNS
