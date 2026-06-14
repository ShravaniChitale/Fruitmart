// js/auth.js

// ✅ SIGNUP LOGIC
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value.trim();
    const password = document.getElementById('signupPassword').value.trim();

    if (!username || !password) return alert("Please fill all fields.");

    // check if user already exists
    const users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[username]) {
      alert("Username already exists! Try another.");
      return;
    }

    users[username] = { password };
    localStorage.setItem('users', JSON.stringify(users));
    alert("Signup successful! Please login.");
    window.location.href = "login.html";
  });
}

// ✅ LOGIN LOGIC
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    const users = JSON.parse(localStorage.getItem('users')) || {};

    if (users[username] && users[username].password === password) {
      localStorage.setItem('loggedInUser', username);
     /* alert("Login successful!");*/     //if require remove comments
      window.location.href = "index.html";
    } else {
      alert("Invalid username or password!");
    }
  });
}

// ✅ CHECK LOGIN ON HOME PAGE
if (window.location.pathname.endsWith("index.html")) {
  const user = localStorage.getItem('loggedInUser');
  if (!user) {
    window.location.href = "login.html";
  } else {
    // Show welcome text + logout button
    const nav = document.querySelector('.main-nav');
    const logoutBtn = document.createElement('button');
    logoutBtn.textContent = "Logout";
    logoutBtn.className = "add-cart-btn";
    logoutBtn.style.marginLeft = "15px";
    logoutBtn.style.fontSize = "1rem";
  /*  logoutBtn.style.backgroundColor = '#3ca63c';
    logoutBtn.style.color = 'white';
    logoutBtn.style.border = 'none';*/
    logoutBtn.onclick = () => {
      localStorage.removeItem('loggedInUser');
      window.location.href = "login.html";
    };

    const welcome = document.createElement('span');
    welcome.textContent = `Welcome, ${user}! 👋`;
    welcome.style.color = "white";
    welcome.style.marginLeft = "20px";

    nav.appendChild(welcome);
    nav.appendChild(logoutBtn);
  }
}
// 🚀 Auto redirect logged-in users away from login/signup pages
if (["login.html", "signup.html"].includes(currentPage)) {
  const user = localStorage.getItem('loggedInUser');
  if (user) {
    window.location.href = "index.html";
  }
}
