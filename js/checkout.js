/*document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const email = document.getElementById("email").value.trim();
    const mob = document.getElementById("mob").value.trim();
    const payment = document.getElementById("payment").value;

    if (!name || !address || !email || !mob || !payment) {
      alert("Please fill in all fields.");
      return;
    }

    // You can send data to server here — but we'll simulate order success
    alert("✅ Order placed successfully!\nThank you for shopping with FruitMart.");

    // Clear cart after order
    localStorage.removeItem("cart");

    // Redirect to home
    window.location.href = "index.html";
  });
});*/

/*
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");
  const totalDiv = document.getElementById("checkout-total");

  // ✅ Get total from localStorage
  const cartTotal = localStorage.getItem("cartTotal");

  if (cartTotal) {
    totalDiv.textContent = `Total Amount: $${cartTotal}`;
  } else {
    totalDiv.textContent = "Your cart is empty.";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const email = document.getElementById("email").value.trim();
    const mob = document.getElementById("mob").value.trim();
    const payment = document.getElementById("payment").value;

    if (!name || !address || !email || !mob || !payment) {
      alert("Please fill in all fields.");
      return;
    }

    alert(`✅ Order placed successfully!\nTotal Bill: $${cartTotal}\nThank you for shopping with FruitMart.`);

    // Clear cart after order
    localStorage.removeItem("cart");
    localStorage.removeItem("cartTotal");

    // Redirect to home
    window.location.href = "index.html";
  });
});
*/



document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");
  const totalDiv = document.getElementById("checkout-total");

  // ✅ Get total from localStorage
  const cartTotal = parseFloat(localStorage.getItem("cartTotal")) || 0;

  if (cartTotal > 0) {
    totalDiv.textContent = `Total Amount: $${cartTotal.toFixed(2)}`;
  } else {
    totalDiv.textContent = "Your cart is empty.";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const email = document.getElementById("email").value.trim();
    const mob = document.getElementById("mob").value.trim();
    const payment = document.getElementById("payment").value;

    if (!name || !address || !email || !mob || !payment) {
      alert("Please fill in all fields.");
      return;
    }

    // ✅ Check if cart is empty before placing order
    if (cartTotal <= 0) {
      alert("🛒 Your cart is empty. Please do some shopping first!");
      window.location.href = "products.html"; // optional redirect to products
      return;
    }

    alert(`✅ Order placed successfully!\nTotal Bill: $${cartTotal.toFixed(2)}\nThank you for shopping with FruitMart.`);

    // Clear cart after order
    localStorage.removeItem("cart");
    localStorage.removeItem("cartTotal");

    // Redirect to home
    window.location.href = "index.html";
  });
});

